import { afterAll, beforeAll, beforeEach, expect, test, vi } from "vitest";
import express from "express";
import cookieParser from "cookie-parser";
import type { Server } from "node:http";
const mock = vi.hoisted(() => ({
  create: vi.fn(),
  update: vi.fn(),
  findUnique: vi.fn(),
  findFirst: vi.fn(),
  session: vi.fn(),
  member: vi.fn(),
  razorpay: vi.fn(),
  settle: vi.fn(),
  signature: vi.fn(),
  decrypt: vi.fn(),
  reconcile: vi.fn(),
  requestCreate: vi.fn(),
  encrypt: vi.fn(),
}));
vi.mock("../config", () => ({
  config: {
    NODE_ENV: "test",
    PII_KEYRING: "[]",
    RAZORPAY_KEY_ID: "rzp_test_example",
    RAZORPAY_KEY_SECRET: "secret",
  },
}));
vi.mock("../db", () => ({
  db: {
    contribution: {
      create: mock.create,
      update: mock.update,
      findUnique: mock.findUnique,
      findFirst: mock.findFirst,
    },
    memberSession: { findUnique: mock.session },
    member: { findUniqueOrThrow: mock.member },
    request: { create: mock.requestCreate },
  },
}));
vi.mock("../support", () => ({
  hash: (s: string) => `hash:${s}`,
  emailHash: vi.fn(),
  token: () => "a".repeat(64),
  encrypt: mock.encrypt,
  decrypt: mock.decrypt,
  razorpay: mock.razorpay,
  settlePayment: mock.settle,
  validSignature: mock.signature,
  reconcileOrder: mock.reconcile,
}));
import { contributions } from "./contributions";
import { members } from "./members";
let server: Server, origin: string;
const id = "2cbf8056-4030-48e1-96b0-e0e9ef92bb26",
  accessToken = "a".repeat(64);
const donor = {
  fullName: "Test Donor",
  email: "test@example.invalid",
  phone: "9876543210",
  occupation: "Teacher",
  message: "For dignity",
  consent: true,
  amount: 10000,
};
beforeAll(async () => {
  const app = express();
  app.use(express.json(), cookieParser());
  app.use("/contributions", contributions);
  app.use("/members", members);
  server = app.listen(0, "127.0.0.1");
  await new Promise<void>((resolve) => server.once("listening", resolve));
  origin = `http://127.0.0.1:${(server.address() as { port: number }).port}/contributions`;
});
afterAll(() => {
  server?.closeAllConnections();
  server?.close();
});
beforeEach(() => {
  vi.resetAllMocks();
  mock.encrypt.mockReturnValue({ protected: true });
  mock.razorpay.mockResolvedValue({ id: "order_example" });
  mock.create.mockResolvedValue({});
  mock.update.mockResolvedValue({});
  mock.session.mockResolvedValue({
    memberId: "member",
    expiresAt: new Date(Date.now() + 60000),
  });
  mock.member.mockResolvedValue({
    id: "member",
    plan: "DISTRICT",
    active: false,
    encrypted: {},
  });
  mock.decrypt.mockReturnValue({ fullName: "Test Donor" });
  mock.reconcile.mockResolvedValue(false);
});
test("member red alerts require a session and use the server's member contact details", async () => {
  const alert = {
    subject: "Welfare concern",
    description: "Please review a concern about member welfare",
    urgency: "URGENT",
    safeToCall: false,
    consent: true,
  };
  const url = origin.replace("/contributions", "/members/alerts");
  const headers = { "Content-Type": "application/json" };
  expect(
    (await fetch(url, { method: "POST", headers, body: JSON.stringify(alert) }))
      .status,
  ).toBe(401);
  expect(mock.requestCreate).not.toHaveBeenCalled();
  mock.decrypt.mockReturnValue({
    fullName: "Registered Member",
    phone: "9876543210",
    email: "member@example.invalid",
    state: "Telangana",
    district: "Hyderabad",
  });
  const response = await fetch(url, {
    method: "POST",
    headers: { ...headers, Cookie: `pv_member=${accessToken}` },
    body: JSON.stringify(alert),
  });
  expect(response.status).toBe(201);
  expect(mock.encrypt).toHaveBeenCalledWith(
    expect.objectContaining({
      memberId: "member",
      phone: "9876543210",
      urgency: "URGENT",
    }),
    expect.any(String),
  );
  expect(mock.requestCreate.mock.calls[0][0].data).toMatchObject({
    kind: "member-alert",
    encrypted: { protected: true },
  });
});
test("member red alerts reject forged account identifiers", async () => {
  const response = await fetch(
    origin.replace("/contributions", "/members/alerts"),
    {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Cookie: `pv_member=${accessToken}`,
      },
      body: JSON.stringify({
        subject: "Welfare concern",
        description: "Please review this concern",
        urgency: "URGENT",
        safeToCall: false,
        consent: true,
        memberId: "victim",
      }),
    },
  );
  expect(response.status).toBe(400);
  expect(mock.requestCreate).not.toHaveBeenCalled();
});
async function post(path: string, body: unknown, signedIn = false) {
  return fetch(origin + path, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      ...(signedIn ? { Cookie: `pv_member=${accessToken}` } : {}),
    },
    body: JSON.stringify(body),
  });
}
test("guest donations require no login and preserve donor details in encrypted persistence", async () => {
  const response = await post("/donate", donor);
  expect(response.status).toBe(201);
  expect(mock.create.mock.calls[0][0].data).toMatchObject({
    kind: "DONATION",
    amount: 10000,
    memberId: undefined,
    encrypted: { protected: true },
  });
  expect((await response.json()).accessToken).toBe(accessToken);
});
test("signed-in donations are associated using the session", async () => {
  expect((await post("/donate", donor, true)).status).toBe(201);
  expect(mock.create.mock.calls[0][0].data.memberId).toBe("member");
});
test("a donor cannot forge another member ID", async () => {
  expect((await post("/donate", { ...donor, memberId: "victim" })).status).toBe(
    400,
  );
  expect(mock.create).not.toHaveBeenCalled();
});
test("membership payments use the server's District contribution", async () => {
  expect((await post("/membership", { amount: 1 }, true)).status).toBe(201);
  expect(mock.razorpay).toHaveBeenCalledWith(
    "orders",
    expect.objectContaining({ amount: 200000 }),
  );
});
test("membership checkout requires authentication", async () => {
  expect((await post("/membership", {})).status).toBe(401);
  expect(mock.create).not.toHaveBeenCalled();
});
test("guest receipt details require the matching private token", async () => {
  mock.findUnique.mockResolvedValue({
    id,
    accessHash: "hash:wrong",
    status: "PAID",
  });
  expect((await post("/receipt", { id, accessToken })).status).toBe(404);
  expect(mock.decrypt).not.toHaveBeenCalled();
});
test("pending payments cannot generate a receipt", async () => {
  mock.findUnique.mockResolvedValue({
    id,
    accessHash: `hash:${accessToken}`,
    status: "PENDING",
    orderId: "order_example",
  });
  const response = await post("/receipt", { id, accessToken });
  expect(response.status).toBe(202);
  expect(await response.json()).toEqual({ status: "PENDING" });
  expect(mock.decrypt).not.toHaveBeenCalled();
});
test("member receipts are restricted to the signed-in member", async () => {
  mock.findFirst.mockResolvedValue(null);
  const response = await fetch(`${origin}/member-receipt/${id}`, {
    headers: { Cookie: `pv_member=${accessToken}` },
  });
  expect(response.status).toBe(404);
  expect(mock.findFirst).toHaveBeenCalledWith({
    where: { id, memberId: "member", status: "PAID" },
  });
  expect(mock.decrypt).not.toHaveBeenCalled();
});
test("invalid checkout signatures cannot settle payments", async () => {
  mock.findUnique.mockResolvedValue({
    id,
    orderId: "order_example",
    accessHash: `hash:${accessToken}`,
  });
  mock.signature.mockReturnValue(false);
  const response = await post("/verify", {
    id,
    accessToken,
    razorpay_order_id: "order_example",
    razorpay_payment_id: "pay_example",
    razorpay_signature: "invalid",
  });
  expect(response.status).toBe(403);
  expect(mock.settle).not.toHaveBeenCalled();
});
