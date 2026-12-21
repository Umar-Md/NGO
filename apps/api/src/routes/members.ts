import {
  Router,
  type Request,
  type Response,
  type NextFunction,
} from "express";
import { randomUUID } from "node:crypto";
import argon2 from "argon2";
import { rateLimit } from "express-rate-limit";
import { z } from "zod";
import { memberSchema, memberAlertSchema } from "@pv/shared";
import { db } from "../db";
import { config } from "../config";
import {
  hash,
  emailHash,
  token,
  encrypt,
  decrypt,
  reconcileOrder,
} from "../support";
export const members = Router();
const cookie = {
  httpOnly: true,
  secure: config.NODE_ENV === "production",
  sameSite: "strict" as const,
  path: "/api",
  maxAge: 86400000,
};
async function session(res: Response, memberId: string) {
  const value = token();
  await db.memberSession.create({
    data: {
      id: hash(value),
      memberId,
      expiresAt: new Date(Date.now() + cookie.maxAge),
    },
  });
  res.cookie("pv_member", value, cookie);
}
export async function requireMember(
  req: Request,
  res: Response,
  next: NextFunction,
) {
  res.set("Cache-Control", "no-store");
  const value = req.cookies.pv_member;
  if (typeof value !== "string" || !/^[a-f0-9]{64}$/.test(value)) {
    res.sendStatus(401);
    return;
  }
  const s = await db.memberSession.findUnique({ where: { id: hash(value) } });
  if (!s || s.expiresAt <= new Date()) {
    res.sendStatus(401);
    return;
  }
  res.locals.memberId = s.memberId;
  next();
}
members.post(
  "/register",
  rateLimit({ windowMs: 3600000, limit: 10 }),
  async (req, res) => {
    const p = memberSchema.safeParse(req.body);
    if (!p.success) {
      res.status(400).json({
        error:
          "Please check all registration fields. Passwords need at least 12 characters.",
      });
      return;
    }
    const { password, plan, ...details } = p.data;
    const email = emailHash(details.email);
    const id = `PV-${randomUUID()}`;
    try {
      await db.member.create({
        data: {
          id,
          emailHash: email,
          passwordHash: await argon2.hash(password + config.PASSWORD_PEPPER),
          plan,
          encrypted: encrypt(details, id),
        },
      });
    } catch (error) {
      if ((error as { code?: string }).code === "P2002") {
        res.status(409).json({
          error:
            "Unable to register this email. If you already have an account, please sign in.",
        });
        return;
      }
      throw error;
    }
    await session(res, id);
    res.status(201).json({ id });
  },
);
members.post(
  "/login",
  rateLimit({ windowMs: 900000, limit: 5 }),
  async (req, res) => {
    const p = z
      .object({
        email: z.string().email().max(254),
        password: z.string().min(1).max(128),
      })
      .strict()
      .safeParse(req.body);
    if (!p.success) {
      res.sendStatus(400);
      return;
    }
    const m = await db.member.findUnique({
      where: { emailHash: emailHash(p.data.email) },
    });
    if (
      !m ||
      !(await argon2.verify(
        m.passwordHash,
        p.data.password + config.PASSWORD_PEPPER,
      ))
    ) {
      res.status(401).json({ error: "Email or password is incorrect." });
      return;
    }
    await session(res, m.id);
    res.json({ ok: true });
  },
);
members.use(requireMember);
members.post(
  "/alerts",
  rateLimit({ windowMs: 3600000, limit: 10 }),
  async (req, res) => {
    const p = memberAlertSchema.safeParse(req.body);
    if (!p.success) {
      res.status(400).json({ error: "Check your alert details and consent." });
      return;
    }
    const member = await db.member.findUniqueOrThrow({
      where: { id: res.locals.memberId },
    });
    const contact = decrypt(member.encrypted, member.id);
    const id = randomUUID();
    await db.request.create({
      data: {
        id,
        kind: "member-alert",
        encrypted: encrypt(
          {
            ...p.data,
            memberId: member.id,
            name: contact.fullName,
            phone: contact.phone,
            email: contact.email,
            state: contact.state,
            district: contact.district,
          },
          id,
        ),
      },
    });
    res.status(201).json({ id });
  },
);
members.get("/me", async (_req, res) => {
  const pending = await db.contribution.findUnique({
    where: { membershipFor: res.locals.memberId },
  });
  if (pending?.status === "PENDING" && pending.orderId)
    await reconcileOrder(pending.orderId).catch(() => false);
  const m = await db.member.findUniqueOrThrow({
    where: { id: res.locals.memberId },
  });
  const contributions = await db.contribution.findMany({
    where: { memberId: m.id },
    orderBy: { createdAt: "desc" },
    take: 100,
  });
  res.json({
    id: m.id,
    plan: m.plan,
    active: m.active,
    createdAt: m.createdAt,
    details: decrypt(m.encrypted, m.id),
    contributions: contributions.map(({ encrypted, accessHash, ...c }) => c),
  });
});
members.post("/logout", async (req, res) => {
  await db.memberSession.deleteMany({
    where: { id: hash(req.cookies.pv_member) },
  });
  res.clearCookie("pv_member", { path: cookie.path }).sendStatus(204);
});
