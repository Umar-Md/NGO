import { Router } from "express";
import { randomBytes, createHash } from "node:crypto";
import argon2 from "argon2";
import { authenticator } from "otplib";
import { z } from "zod";
import { db } from "../db";
import { config } from "../config";
import { rateLimit } from "express-rate-limit";
export const admin = Router();
const hash = (s: string) => createHash("sha256").update(s).digest("hex");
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
  next();
});
admin.get("/requests", async (_req, res) => {
  res.json(
    await db.request.findMany({
      select: { id: true, kind: true, createdAt: true },
      take: 100,
      orderBy: { createdAt: "desc" },
    }),
  );
});
admin.post("/logout", async (req, res) => {
  await db.session.deleteMany({ where: { id: hash(req.cookies.pv_session) } });
  res.clearCookie("pv_session", { path: cookie.path }).sendStatus(204);
});
