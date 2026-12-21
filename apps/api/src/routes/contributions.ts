import { Router } from "express";
import { randomUUID } from "node:crypto";
import { z } from "zod";
import { donationSchema, membershipPlans } from "@pv/shared";
import { db } from "../db";
import { config } from "../config";
import {
  decrypt,
  encrypt,
  hash,
  token,
  razorpay,
  settlePayment,
  validSignature,
  reconcileOrder,
} from "../support";
import { requireMember } from "./members";
export const contributions = Router();
contributions.use((_req, res, next) => {
  res.set("Cache-Control", "no-store");
  next();
});
contributions.get("/config", (_req, res) =>
  res.json({
    enabled: Boolean(config.RAZORPAY_KEY_ID && config.RAZORPAY_KEY_SECRET),
  }),
);
async function createOrder(
  kind: string,
  details: unknown,
  amount: number,
  memberId?: string,
) {
  const id = randomUUID();
  const accessToken = token();
  // Persist before contacting the gateway so a timeout never loses the local record.
  await db.contribution.create({
    data: {
      id,
      kind,
      amount,
      memberId,
      status: "CREATING",
      membershipFor: kind === "MEMBERSHIP" ? memberId : undefined,
      encrypted: encrypt(details, id),
      accessHash: hash(accessToken),
    },
  });
  try {
    const order = await razorpay("orders", {
      amount,
      currency: "INR",
      receipt: id,
    });
    await db.contribution.update({
      where: { id },
      data: { orderId: order.id, status: "PENDING" },
    });
    return {
      id,
      accessToken,
      orderId: order.id,
      amount,
      key: config.RAZORPAY_KEY_ID,
    };
  } catch (error) {
    await db.contribution.updateMany({
      where: { id, status: "CREATING" },
      data: { status: "PENDING" },
    });
    throw error;
  }
}
contributions.post("/donate", async (req, res) => {
  const p = donationSchema.safeParse(req.body);
  if (!p.success) {
    res.status(400).json({
      error: "Please check donor details and donation amount (minimum Rs. 1).",
    });
    return;
  }
  if (!config.RAZORPAY_KEY_ID || !config.RAZORPAY_KEY_SECRET) {
    res.status(503).json({
      error: "Online donations will open soon. Please try again later.",
    });
    return;
  }
  // A valid member session associates donations without trusting a client-supplied member ID.
  let memberId: string | undefined;
  const value = req.cookies.pv_member;
  if (typeof value === "string" && /^[a-f0-9]{64}$/.test(value)) {
    const session = await db.memberSession.findUnique({
      where: { id: hash(value) },
    });
    if (session && session.expiresAt > new Date()) memberId = session.memberId;
  }
  const { amount, ...details } = p.data;
  res
    .status(201)
    .json(await createOrder("DONATION", details, amount, memberId));
});
contributions.post("/membership", requireMember, async (_req, res) => {
  const m = await db.member.findUniqueOrThrow({
    where: { id: res.locals.memberId },
  });
  if (m.active) {
    res.status(409).json({ error: "Your membership is already active." });
    return;
  }
  if (!config.RAZORPAY_KEY_ID || !config.RAZORPAY_KEY_SECRET) {
    res.status(503).json({
      error: "Membership payments will open soon. Your registration is saved.",
    });
    return;
  }
  const plan = membershipPlans[m.plan as keyof typeof membershipPlans];
  // Reuse the existing order so repeated clicks cannot create duplicate membership charges.
  const existing = await db.contribution.findUnique({
    where: { membershipFor: m.id },
  });
  if (existing) {
    if (existing.status === "CREATING") {
      res.status(409).json({
        error: "Checkout is being prepared. Please wait before trying again.",
      });
      return;
    }
    if (existing.status === "PAID") {
      res.status(409).json({
        error: "Your membership is already paid. Refresh your profile.",
      });
      return;
    }
    if (existing.orderId && (await reconcileOrder(existing.orderId))) {
      res.status(409).json({
        error:
          "Payment confirmed. Refresh your profile to view your certificate.",
      });
      return;
    }
    const accessToken = token();
    let orderId = existing.orderId;
    let expectedStatus = "PENDING";
    if (!orderId) {
      const claimed = await db.contribution.updateMany({
        where: { id: existing.id, status: "PENDING", orderId: null },
        data: { status: "CREATING" },
      });
      if (!claimed.count) {
        res.status(409).json({
          error: "Checkout is being prepared. Please wait before trying again.",
        });
        return;
      }
      expectedStatus = "CREATING";
      try {
        orderId = (
          await razorpay("orders", {
            amount: existing.amount,
            currency: "INR",
            receipt: existing.id,
          })
        ).id;
      } catch (error) {
        await db.contribution.update({
          where: { id: existing.id },
          data: { status: "PENDING" },
        });
        throw error;
      }
    }
    const updated = await db.contribution.updateMany({
      where: { id: existing.id, status: expectedStatus },
      data: { accessHash: hash(accessToken), orderId, status: "PENDING" },
    });
    if (!updated.count) {
      res
        .status(409)
        .json({
          error: "Payment status changed. Please refresh your profile.",
        });
      return;
    }
    res.json({
      id: existing.id,
      accessToken,
      orderId,
      amount: existing.amount,
      key: config.RAZORPAY_KEY_ID,
    });
    return;
  }
  res
    .status(201)
    .json(
      await createOrder(
        "MEMBERSHIP",
        decrypt(m.encrypted, m.id),
        plan.amount,
        m.id,
      ),
    );
});
const accessSchema = z.object({
  id: z.string().uuid(),
  accessToken: z.string().regex(/^[a-f0-9]{64}$/),
});
contributions.post("/verify", async (req, res) => {
  const p = accessSchema
    .extend({
      razorpay_payment_id: z.string().regex(/^pay_[A-Za-z0-9]+$/),
      razorpay_order_id: z.string().regex(/^order_[A-Za-z0-9]+$/),
      razorpay_signature: z.string(),
    })
    .strict()
    .safeParse(req.body);
  if (!p.success) {
    res.sendStatus(400);
    return;
  }
  const c = await db.contribution.findUnique({ where: { id: p.data.id } });
  if (
    !c ||
    c.accessHash !== hash(p.data.accessToken) ||
    c.orderId !== p.data.razorpay_order_id ||
    !config.RAZORPAY_KEY_SECRET ||
    !validSignature(
      `${c.orderId}|${p.data.razorpay_payment_id}`,
      p.data.razorpay_signature,
      config.RAZORPAY_KEY_SECRET,
    )
  ) {
    res.sendStatus(403);
    return;
  }
  const paid = await settlePayment(c.orderId, p.data.razorpay_payment_id);
  res.status(paid ? 200 : 202).json({ status: paid ? "PAID" : "PENDING" });
});
contributions.post("/receipt", async (req, res) => {
  const p = accessSchema.strict().safeParse(req.body);
  if (!p.success) {
    res.sendStatus(400);
    return;
  }
  let c = await db.contribution.findUnique({ where: { id: p.data.id } });
  if (!c || c.accessHash !== hash(p.data.accessToken)) {
    res.sendStatus(404);
    return;
  }
  if (c.status === "PENDING" && c.orderId && (await reconcileOrder(c.orderId)))
    c = await db.contribution.findUniqueOrThrow({ where: { id: c.id } });
  if (c.status !== "PAID") {
    res.status(202).json({ status: c.status });
    return;
  }
  res.json({
    id: c.id,
    amount: c.amount,
    kind: c.kind,
    paidAt: c.paidAt,
    paymentId: c.paymentId,
    details: decrypt(c.encrypted, c.id),
    testMode: config.RAZORPAY_KEY_ID?.startsWith("rzp_test_"),
  });
});
contributions.get("/member-receipt/:id", requireMember, async (req, res) => {
  const c = await db.contribution.findFirst({
    where: {
      id: String(req.params.id),
      memberId: res.locals.memberId,
      status: "PAID",
    },
  });
  if (!c) {
    res.sendStatus(404);
    return;
  }
  res.json({
    id: c.id,
    amount: c.amount,
    kind: c.kind,
    paidAt: c.paidAt,
    paymentId: c.paymentId,
    details: decrypt(c.encrypted, c.id),
    testMode: config.RAZORPAY_KEY_ID?.startsWith("rzp_test_"),
  });
});
