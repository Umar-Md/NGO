import { beforeEach, afterEach, describe, expect, it, vi } from "vitest";
const mocks = vi.hoisted(() => ({
  findUnique: vi.fn(),
  updateMany: vi.fn(),
  memberUpdate: vi.fn(),
}));
vi.mock("./config", () => ({
  config: {
    PII_KEYRING: '["test"]',
    PASSWORD_PEPPER: "test-pepper",
    RAZORPAY_KEY_ID: "rzp_test_example",
    RAZORPAY_KEY_SECRET: "example-secret",
  },
}));
vi.mock("@pv/crypto", () => ({
  decodeKey: vi.fn(),
  seal: vi.fn(),
  open: vi.fn(),
}));
vi.mock("./db", () => ({
  db: {
    contribution: { findUnique: mocks.findUnique },
    $transaction: (fn: (tx: unknown) => unknown) =>
      fn({
        contribution: { updateMany: mocks.updateMany },
        member: { update: mocks.memberUpdate },
      }),
  },
}));
import { settlePayment, reconcileOrder } from "./support";
const payment = {
  id: "pay_example",
  order_id: "order_example",
  amount: 200000,
  currency: "INR",
  status: "captured",
  created_at: 1700000000,
};
beforeEach(() => {
  vi.resetAllMocks();
  mocks.findUnique.mockResolvedValue({
    id: "contribution",
    orderId: "order_example",
    amount: 200000,
    kind: "MEMBERSHIP",
    memberId: "member",
  });
  mocks.updateMany.mockResolvedValue({ count: 1 });
  vi.stubGlobal(
    "fetch",
    vi.fn().mockResolvedValue({ ok: true, json: async () => payment }),
  );
});
afterEach(() => vi.unstubAllGlobals());
describe("captured payment settlement", () => {
  it("activates membership only after a matching captured payment", async () => {
    expect(await settlePayment("order_example", "pay_example")).toBe(true);
    expect(mocks.memberUpdate).toHaveBeenCalledWith({
      where: { id: "member" },
      data: { active: true },
    });
    expect(mocks.updateMany.mock.calls[0][0].where.status).toBe("PENDING");
  });
  it.each([
    { amount: 100 },
    { currency: "USD" },
    { order_id: "order_other" },
    { status: "authorized" },
    { status: "failed" },
    { id: "pay_other" },
  ])(
    "does not issue receipts or activate membership for mismatched payment %o",
    async (mismatch) => {
      vi.mocked(fetch).mockResolvedValue({
        ok: true,
        json: async () => ({ ...payment, ...mismatch }),
      } as Response);
      expect(await settlePayment("order_example", "pay_example")).toBe(false);
      expect(mocks.updateMany).not.toHaveBeenCalled();
      expect(mocks.memberUpdate).not.toHaveBeenCalled();
    },
  );
  it("handles repeated callbacks without activating twice", async () => {
    mocks.updateMany.mockResolvedValue({ count: 0 });
    expect(await settlePayment("order_example", "pay_example")).toBe(true);
    expect(mocks.memberUpdate).not.toHaveBeenCalled();
  });
  it("does not turn a member donation into membership activation", async () => {
    mocks.findUnique.mockResolvedValue({
      id: "donation",
      orderId: "order_example",
      amount: 200000,
      kind: "DONATION",
      memberId: "member",
    });
    await settlePayment("order_example", "pay_example");
    expect(mocks.memberUpdate).not.toHaveBeenCalled();
  });
  it("recovers captured payments when a checkout callback is missed", async () => {
    vi.mocked(fetch).mockResolvedValueOnce({
      ok: true,
      json: async () => ({ items: [payment] }),
    } as Response);
    expect(await reconcileOrder("order_example")).toBe(true);
    expect(mocks.updateMany).toHaveBeenCalled();
  });
  it("keeps unpaid orders pending", async () => {
    vi.mocked(fetch).mockResolvedValueOnce({
      ok: true,
      json: async () => ({ items: [{ ...payment, status: "authorized" }] }),
    } as Response);
    expect(await reconcileOrder("order_example")).toBe(false);
    expect(mocks.updateMany).not.toHaveBeenCalled();
  });
});
