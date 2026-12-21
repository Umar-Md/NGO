import {
  createHash,
  createHmac,
  randomBytes,
  timingSafeEqual,
} from "node:crypto";
import { decodeKey, open, seal, type Envelope } from "@pv/crypto";
import { config } from "./config";
import { db } from "./db";
const keys = (JSON.parse(config.PII_KEYRING) as string[]).map(decodeKey);
export const hash = (s: string) => createHash("sha256").update(s).digest("hex");
export const emailHash = (s: string) =>
  createHmac("sha256", config.PASSWORD_PEPPER)
    .update(s.trim().toLowerCase())
    .digest("hex");
export const token = () => randomBytes(32).toString("hex");
export const encrypt = (value: unknown, id: string) =>
  seal(JSON.stringify(value), keys[0], id);
export const decrypt = (value: unknown, id: string) =>
  JSON.parse(open(value as Envelope, keys, id));
export function validSignature(
  body: string | Buffer,
  signature: unknown,
  secret: string,
) {
  if (typeof signature !== "string" || !/^[a-f0-9]{64}$/.test(signature))
    return false;
  return timingSafeEqual(
    createHmac("sha256", secret).update(body).digest(),
    Buffer.from(signature, "hex"),
  );
}
export async function razorpay(path: string, body?: unknown) {
  if (!config.RAZORPAY_KEY_ID || !config.RAZORPAY_KEY_SECRET)
    throw new Error("Payments are not configured");
  const response = await fetch(`https://api.razorpay.com/v1/${path}`, {
    method: body ? "POST" : "GET",
    headers: {
      Authorization: `Basic ${Buffer.from(`${config.RAZORPAY_KEY_ID}:${config.RAZORPAY_KEY_SECRET}`).toString("base64")}`,
      "Content-Type": "application/json",
    },
    ...(body ? { body: JSON.stringify(body) } : {}),
    signal: AbortSignal.timeout(15000),
  });
  if (!response.ok) throw new Error("Payment provider unavailable");
  return response.json();
}
export async function settlePayment(orderId: string, paymentId: string) {
  const contribution = await db.contribution.findUnique({ where: { orderId } });
  if (!contribution) throw new Error("Unknown payment order");
  const payment = await razorpay(`payments/${encodeURIComponent(paymentId)}`);
  if (
    payment.order_id !== contribution.orderId ||
    payment.id !== paymentId ||
    payment.amount !== contribution.amount ||
    payment.currency !== "INR" ||
    payment.status !== "captured"
  )
    return false;
  await db.$transaction(async (tx) => {
    const changed = await tx.contribution.updateMany({
      where: { id: contribution.id, status: "PENDING" },
      data: {
        status: "PAID",
        paymentId,
        paidAt: new Date(payment.created_at * 1000),
      },
    });
    if (
      changed.count &&
      contribution.kind === "MEMBERSHIP" &&
      contribution.memberId
    )
      await tx.member.update({
        where: { id: contribution.memberId },
        data: { active: true },
      });
  });
  return true;
}
export async function reconcileOrder(orderId: string) {
  const payments = await razorpay(
    `orders/${encodeURIComponent(orderId)}/payments`,
  );
  const captured = payments.items?.find(
    (p: { status: string }) => p.status === "captured",
  );
  if (captured) return settlePayment(orderId, captured.id);
  return false;
}
