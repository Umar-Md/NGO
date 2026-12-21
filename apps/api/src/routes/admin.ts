import { Router } from "express";
import { randomBytes, createHash } from "node:crypto";
import argon2 from "argon2";
import { authenticator } from "otplib";
import { z } from "zod";
import { db } from "../db";
import { config } from "../config";
import { rateLimit } from "express-rate-limit";
import { decodeKey, open, seal, type Envelope } from "@pv/crypto";
import { decrypt } from "../support";
import { adminContent } from "./content";
import { requestKinds } from "@pv/shared";
export const admin = Router();
const hash = (s: string) => createHash("sha256").update(s).digest("hex");
const encryptionKeys = (JSON.parse(config.PII_KEYRING) as string[]).map(
  decodeKey,
);
if (!encryptionKeys.length) throw Error("No encryption key");
const requestStatuses = [
  "NEW",
  "TRIAGE",
  "IN_PROGRESS",
  "REFERRED",
  "RESOLVED",
  "CLOSED",
] as const;
const cookie = {
  httpOnly: true,
  secure: config.NODE_ENV === "production",
  sameSite: "strict" as const,
  path: "/api/admin",
  maxAge: 900000,
};
admin.post(
  "/login",
  rateLimit({ windowMs: 900000, limit: 5 }),
  async (req, res) => {
    const p = z
      .object({
        email: z.string().email(),
        password: z.string().min(12).max(256),
        otp: z.string().regex(/^\d{6}$/),
      })
      .strict()
      .safeParse(req.body);
    if (!p.success) {
      res.sendStatus(400);
      return;
    }
    const a = await db.admin.findUnique({ where: { email: p.data.email } });
    if (
      !a ||
      !(await argon2.verify(
        a.passwordHash,
        p.data.password + config.PASSWORD_PEPPER,
      )) ||
      !authenticator.check(p.data.otp, a.totpSecret)
    ) {
      res.sendStatus(401);
      return;
    }
    const token = randomBytes(32).toString("hex");
    await db.session.create({
      data: {
        id: hash(token),
        adminId: a.id,
        expiresAt: new Date(Date.now() + 900000),
      },
    });
    res.cookie("pv_session", token, cookie).json({ ok: true });
  },
);
admin.use(async (req, res, next) => {
  res.set("Cache-Control", "no-store");
  const token = req.cookies.pv_session;
  if (typeof token !== "string" || !/^([a-f0-9]{64})$/.test(token)) {
    res.sendStatus(401);
    return;
  }
  const s = await db.session.findUnique({ where: { id: hash(token) } });
  if (!s || s.expiresAt < new Date()) {
    res.sendStatus(401);
    return;
  }
  const a = await db.admin.findUnique({ where: { id: s.adminId } });
  if (a?.role !== "ADMIN") {
    res.sendStatus(403);
    return;
  }
  res.locals.adminId = a.id;
  next();
});
admin.use("/content", adminContent);
admin.get("/members", async (_req, res) => {
  const rows = await db.member.findMany({
    take: 500,
    orderBy: { createdAt: "desc" },
  });
  res.json(
    rows.map((m) => ({
      id: m.id,
      plan: m.plan,
      active: m.active,
      createdAt: m.createdAt,
      details: decrypt(m.encrypted, m.id),
    })),
  );
});
admin.get("/contributions/:group", async (req, res) => {
  const group = req.params.group;
  if (!["members", "guests", "membership"].includes(group)) {
    res.sendStatus(404);
    return;
  }
  const rows = await db.contribution.findMany({
    where:
      group === "membership"
        ? { kind: "MEMBERSHIP" }
        : {
            kind: "DONATION",
            memberId: group === "guests" ? null : { not: null },
          },
    take: 500,
    orderBy: { createdAt: "desc" },
  });
  res.json(
    rows.map(({ encrypted, accessHash, ...c }) => ({
      ...c,
      details: decrypt(encrypted, c.id),
    })),
  );
});
admin.get("/requests", async (req, res) => {
  const kind = req.query.kind;
  if (
    kind &&
    (typeof kind !== "string" ||
      ![...requestKinds, "member-alert"].some((allowed) => allowed === kind))
  ) {
    res.status(400).json({ error: "Invalid request type." });
    return;
  }
  res.json(
    await db.request.findMany({
      where: typeof kind === "string" ? { kind } : {},
      select: {
        id: true,
        kind: true,
        status: true,
        assignedTo: true,
        createdAt: true,
        updatedAt: true,
      },
      take: 100,
      orderBy: { createdAt: "desc" },
    }),
  );
});
admin.get("/requests/:id", async (req, res) => {
  const request = await db.request.findUnique({ where: { id: req.params.id } });
  if (!request) {
    res.sendStatus(404);
    return;
  }
  const notes = await db.requestNote.findMany({
    where: { requestId: request.id },
    orderBy: { createdAt: "asc" },
  });
  res.json({
    id: request.id,
    kind: request.kind,
    status: request.status,
    assignedTo: request.assignedTo,
    createdAt: request.createdAt,
    updatedAt: request.updatedAt,
    details: JSON.parse(
      open(request.encrypted as Envelope, encryptionKeys, request.id),
    ),
    notes: notes.map((note) => ({
      id: note.id,
      createdAt: note.createdAt,
      content: open(
        note.encrypted as Envelope,
        encryptionKeys,
        `request-note:${request.id}`,
      ),
    })),
  });
});
admin.patch("/requests/:id", async (req, res) => {
  const input = z
    .object({
      status: z.enum(requestStatuses),
      assignedTo: z.string().max(100).nullable().optional(),
      note: z.string().trim().min(1).max(1000).optional(),
    })
    .strict()
    .safeParse(req.body);
  if (!input.success) {
    res.status(400).json({ error: "Invalid request update" });
    return;
  }
  const request = await db.request.findUnique({ where: { id: req.params.id } });
  if (!request) {
    res.sendStatus(404);
    return;
  }
  await db.$transaction(async (tx) => {
    await tx.request.update({
      where: { id: request.id },
      data: {
        status: input.data.status,
        ...(input.data.assignedTo !== undefined
          ? { assignedTo: input.data.assignedTo || null }
          : {}),
      },
    });
    if (input.data.note) {
      await tx.requestNote.create({
        data: {
          requestId: request.id,
          encrypted: seal(
            input.data.note,
            encryptionKeys[0],
            `request-note:${request.id}`,
          ),
        },
      });
    }
  });
  res.sendStatus(204);
});
admin.post("/logout", async (req, res) => {
  await db.session.deleteMany({ where: { id: hash(req.cookies.pv_session) } });
  res.clearCookie("pv_session", { path: cookie.path }).sendStatus(204);
});
