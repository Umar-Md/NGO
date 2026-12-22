"use client";
import { useEffect, useState } from "react";
import { api, checkout, type CheckoutOrder } from "../lib/payments";
import { type ReceiptData } from "../lib/documents";
import { Receipt } from "./Receipt";
export function DonationForm() {
  const [amount, setAmount] = useState("1000"),
    [busy, setBusy] = useState(false),
    [message, setMessage] = useState("");
  const [order, setOrder] = useState<CheckoutOrder | null>(null),
    [receipt, setReceipt] = useState<ReceiptData | null>(null),
    [enabled, setEnabled] = useState<boolean | null>(null);
  useEffect(() => {
    api<{ enabled: boolean }>("/api/contributions/config")
      .then((v) => setEnabled(v.enabled))
      .catch(() => setEnabled(false));
    try {
      const saved = sessionStorage.getItem("pv-donation");
      if (saved) setOrder(JSON.parse(saved));
    } catch {
      /* optional storage */
    }
  }, []);
  async function getReceipt(current: CheckoutOrder) {
    const result = await api<ReceiptData & { status?: string }>(
      "/api/contributions/receipt",
      { id: current.id, accessToken: current.accessToken },
    );
    if (result.status) {
      setMessage(
        "Payment is still pending. If you were charged, check again shortly; do not pay again.",
      );
      return false;
    }
    setReceipt(result);
    setMessage("");
    return true;
  }
  return (
    <div className="grid gap-8 lg:grid-cols-[1.15fr_0.85fr]">
      <form
        className="panel rounded-[12px]! border-[var(--line)]! shadow-[0_6px_20px_#1b285004]! [a&]:no-underline! [a&]:[transition:transform_0.25s,_border-color_0.25s,_box-shadow_0.25s]! [a&:hover]:[transform:translateY(-5px)]! [a&:hover]:border-[var(--orange)]! [a&:hover]:shadow-[0_16px_35px_#1b285012]!"
        onSubmit={async (event) => {
          event.preventDefault();
          if (order && !receipt) {
            setMessage(
              "You have an existing checkout. Check its status or resume it before starting another contribution.",
            );
            return;
          }
          setBusy(true);
          setMessage("");
          setReceipt(null);
          const fields = Object.fromEntries(new FormData(event.currentTarget));
          const details = {
            fullName: String(fields.fullName),
            phone: String(fields.phone),
            email: String(fields.email),
            occupation: String(fields.occupation),
            message: String(fields.message),
            consent: true,
          };
          try {
            const rupees = Number(amount);
            if (
              !Number.isFinite(rupees) ||
              rupees < 1 ||
              rupees > 100000 ||
              !/^\d+(\.\d{1,2})?$/.test(amount)
            )
              throw new Error(
                "Enter Rs. 1 to Rs. 1,00,000, with up to two decimal places.",
              );
            const current = await api<CheckoutOrder>(
              "/api/contributions/donate",
              { ...details, amount: Math.round(rupees * 100) },
            );
            setOrder(current);
            try {
              sessionStorage.setItem("pv-donation", JSON.stringify(current));
            } catch {
              /* optional storage */
            }
            await checkout(current, details);
            await getReceipt(current);
          } catch (error) {
            setMessage((error as Error).message);
          } finally {
            setBusy(false);
          }
        }}
      >
        <p className="eyebrow flex! items-center! gap-2.5! tracking-[0.15em]! [&::before]:[content:'']! [&::before]:w-5! [&::before]:h-0.5! [&::before]:shrink-0! [&::before]:[background:var(--orange)]!">
          Give with purpose
        </p>
        <h3 className="mt-2">Your kindness. A stronger community.</h3>
        <p className="mt-3 text-sm">
          No account needed. Already signed in? Your donation will also appear
          in your member profile.
        </p>
        <fieldset className="mt-5">
          <legend className="font-semibold">Choose your contribution</legend>
          <div className="my-3 flex flex-wrap gap-2">
            {[500, 1000, 2000, 5000].map((v) => (
              <button
                type="button"
                key={v}
                aria-pressed={amount === String(v)}
                className={`amount-choice ${amount === String(v) ? "selected" : ""} rounded-[7px]! [&.selected]:[background:var(--navy)]! [&.selected]:border-[var(--navy)]!`}
                onClick={() => setAmount(String(v))}
              >
                ₹{v.toLocaleString("en-IN")}
              </button>
            ))}
          </div>
          <label className="field">
            Amount (₹)
            <input
              type="number"
              value={amount}
              onChange={(e) => setAmount(e.target.value)}
              min="1"
              max="100000"
              step="0.01"
              required
            />
          </label>
        </fieldset>
        <div className="grid gap-x-5 sm:grid-cols-2">
          <label className="field">
            Full name
            <input
              name="fullName"
              autoComplete="name"
              minLength={2}
              maxLength={100}
              required
            />
          </label>
          <label className="field">
            Mobile number
            <input
              name="phone"
              type="tel"
              autoComplete="tel-national"
              inputMode="numeric"
              pattern="[6-9][0-9]{9}"
              title="10-digit Indian mobile number"
              maxLength={10}
              required
            />
          </label>
          <label className="field">
            Email address
            <input
              name="email"
              type="email"
              autoComplete="email"
              maxLength={254}
              required
            />
          </label>
          <label className="field">
            Occupation / work
            <input
              name="occupation"
              autoComplete="organization-title"
              minLength={2}
              maxLength={120}
              required
            />
          </label>
        </div>
        <label className="field">
          A message from you (optional)
          <textarea
            name="message"
            placeholder="Tell us what inspires your contribution…"
            maxLength={600}
          />
        </label>
        <label className="flex items-start gap-3 text-sm">
          <input type="checkbox" name="consent" required className="mt-1" />
          <span>
            I agree to the{" "}
            <a href="/privacy" className="underline">
              privacy policy
            </a>{" "}
            and consent to my details being used to process this contribution
            and receipt.
          </span>
        </label>
        <button
          className="btn mt-5 w-full rounded-[8px]! [background:var(--orange-dark)]! shadow-[0_6px_0_#1b285010]! gap-4! [&:hover:not(:disabled)]:[background:var(--navy-dark)]! [&:hover:not(:disabled)]:shadow-[0_10px_24px_#1b285026]!"
          disabled={busy || enabled !== true}
        >
          {busy
            ? "Processing…"
            : enabled === false
              ? "Online donations opening soon"
              : "Donate with Razorpay"}
        </button>
        <p className="mt-3 text-center text-xs text-[#616b80]">
          Secure checkout · INR · Receipt after payment confirmation
        </p>
      </form>
      <div className="grid content-start gap-5" aria-live="polite">
        {message && (
          <p
            className="panel rounded-[12px]! border-[var(--line)]! shadow-[0_6px_20px_#1b285004]! [a&]:no-underline! [a&]:[transition:transform_0.25s,_border-color_0.25s,_box-shadow_0.25s]! [a&:hover]:[transform:translateY(-5px)]! [a&:hover]:border-[var(--orange)]! [a&:hover]:shadow-[0_16px_35px_#1b285012]!"
            role="status"
          >
            {message}
          </p>
        )}
        {order && !receipt && (
          <div className="panel grid gap-3 rounded-[12px]! border-[var(--line)]! shadow-[0_6px_20px_#1b285004]! [a&]:no-underline! [a&]:[transition:transform_0.25s,_border-color_0.25s,_box-shadow_0.25s]! [a&:hover]:[transform:translateY(-5px)]! [a&:hover]:border-[var(--orange)]! [a&:hover]:shadow-[0_16px_35px_#1b285012]!">
            <h3>Track your contribution</h3>
            <p className="break-all text-xs">Reference: {order.id}</p>
            <button
              type="button"
              className="btn rounded-[8px]! [background:var(--orange-dark)]! shadow-[0_6px_0_#1b285010]! gap-4! [&:hover:not(:disabled)]:[background:var(--navy-dark)]! [&:hover:not(:disabled)]:shadow-[0_10px_24px_#1b285026]!"
              disabled={busy}
              onClick={async () => {
                setBusy(true);
                try {
                  await getReceipt(order);
                } catch (e) {
                  setMessage((e as Error).message);
                } finally {
                  setBusy(false);
                }
              }}
            >
              Check payment / Get receipt
            </button>
            <button
              type="button"
              className="btn rounded-[8px]! [background:var(--orange-dark)]! shadow-[0_6px_0_#1b285010]! gap-4! [&:hover:not(:disabled)]:[background:var(--navy-dark)]! [&:hover:not(:disabled)]:shadow-[0_10px_24px_#1b285026]!"
              disabled={busy}
              onClick={async () => {
                setBusy(true);
                try {
                  if (await getReceipt(order)) return;
                  await checkout(order, { fullName: "", email: "", phone: "" });
                  await getReceipt(order);
                } catch (e) {
                  setMessage((e as Error).message);
                } finally {
                  setBusy(false);
                }
              }}
            >
              Resume secure checkout
            </button>
            <p className="text-xs">
              Receipt access is saved in this browser tab. Download your receipt
              after payment.
            </p>
            <button
              type="button"
              className="text-sm underline"
              disabled={busy}
              onClick={() => {
                setOrder(null);
                setMessage(
                  "Ready for a new contribution. If your previous payment was debited, contact us with its reference before paying again.",
                );
                try {
                  sessionStorage.removeItem("pv-donation");
                } catch {
                  /* optional storage */
                }
              }}
            >
              Start a new contribution
            </button>
          </div>
        )}
        {receipt ? (
          <Receipt key={receipt.id} receipt={receipt} />
        ) : (
          <div className="donation-note panel rounded-[12px]! border-[var(--line)]! shadow-[0_6px_20px_#1b285004]! [a&]:no-underline! [a&]:[transition:transform_0.25s,_border-color_0.25s,_box-shadow_0.25s]! [a&:hover]:[transform:translateY(-5px)]! [a&:hover]:border-[var(--orange)]! [a&:hover]:shadow-[0_16px_35px_#1b285012]!">
            <p className="eyebrow flex! items-center! gap-2.5! tracking-[0.15em]! [&::before]:[content:'']! [&::before]:w-5! [&::before]:h-0.5! [&::before]:shrink-0! [&::before]:[background:var(--orange)]!">
              A little goes a long way
            </p>
            <h3 className="mt-4">
              Stand beside a voice that needs to be heard.
            </h3>
            <p className="mt-4">
              Your voluntary contribution supports awareness, dignity and
              community empowerment.
            </p>
            <div className="my-6 h-px bg-[#de511c]" />
            <p className="text-sm">
              Once your payment is confirmed, watch your receipt print here.
              Download it or save a PDF for your records.
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
