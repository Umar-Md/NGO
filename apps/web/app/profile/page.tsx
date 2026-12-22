"use client";
import { useEffect, useState } from "react";
import Link from "next/link";
import { membershipPlans } from "@pv/shared";
import { api, checkout, type CheckoutOrder } from "../../lib/payments";
import {
  date,
  money,
  downloadSvg,
  wrapLine,
  type ReceiptData,
} from "../../lib/documents";
import { Receipt } from "../../components/Receipt";
type Member = {
  id: string;
  plan: keyof typeof membershipPlans;
  active: boolean;
  createdAt: string;
  details: {
    fullName: string;
    email: string;
    phone: string;
    occupation: string;
    state: string;
    district: string;
  };
  contributions: {
    id: string;
    kind: string;
    status: string;
    amount: number;
    createdAt: string;
  }[];
};
export default function Profile() {
  const [member, setMember] = useState<Member | null>(null),
    [loading, setLoading] = useState(true),
    [busy, setBusy] = useState(false),
    [message, setMessage] = useState("");
  const [receipt, setReceipt] = useState<ReceiptData | null>(null);
  async function refresh() {
    const m = await api<Member>("/api/members/me");
    setMember(m);
  }
  useEffect(() => {
    refresh()
      .catch(() => {})
      .finally(() => setLoading(false));
  }, []);
  if (loading)
    return (
      <section className="wrap">
        <p role="status">Loading your membership…</p>
      </section>
    );
  return (
    <section className="wrap grid gap-7">
      <p className="eyebrow flex! items-center! gap-2.5! tracking-[0.15em]! [&::before]:[content:'']! [&::before]:w-5! [&::before]:h-0.5! [&::before]:shrink-0! [&::before]:[background:var(--orange)]!">
        Your place in our community
      </p>
      <h1>Member profile</h1>
      <nav className="flex flex-wrap gap-3" aria-label="Member services">
        <Link
          className="amount-choice rounded-[7px]! [&.selected]:[background:var(--navy)]! [&.selected]:border-[var(--navy)]!"
          href="/member-alert"
        >
          Member red alert
        </Link>
        <Link
          className="amount-choice rounded-[7px]! [&.selected]:[background:var(--navy)]! [&.selected]:border-[var(--navy)]!"
          href="/membership/policy"
        >
          Membership authentication &amp; policies
        </Link>
        <Link
          className="amount-choice rounded-[7px]! [&.selected]:[background:var(--navy)]! [&.selected]:border-[var(--navy)]!"
          href="/members"
        >
          Public representative directory
        </Link>
      </nav>
      <p role="status">{message}</p>
      {!member ? (
        <form
          className="panel max-w-lg rounded-[12px]! border-[var(--line)]! shadow-[0_6px_20px_#1b285004]! [a&]:no-underline! [a&]:[transition:transform_0.25s,_border-color_0.25s,_box-shadow_0.25s]! [a&:hover]:[transform:translateY(-5px)]! [a&:hover]:border-[var(--orange)]! [a&:hover]:shadow-[0_16px_35px_#1b285012]!"
          onSubmit={async (e) => {
            e.preventDefault();
            setBusy(true);
            setMessage("");
            try {
              await api(
                "/api/members/login",
                Object.fromEntries(new FormData(e.currentTarget)),
              );
              await refresh();
            } catch (error) {
              setMessage((error as Error).message);
            } finally {
              setBusy(false);
            }
          }}
        >
          <h3>Welcome back</h3>
          <label className="field">
            Email
            <input name="email" type="email" autoComplete="username" required />
          </label>
          <label className="field">
            Password
            <input
              name="password"
              type="password"
              autoComplete="current-password"
              required
            />
          </label>
          <button
            className="btn rounded-[8px]! [background:var(--orange-dark)]! shadow-[0_6px_0_#1b285010]! gap-4! [&:hover:not(:disabled)]:[background:var(--navy-dark)]! [&:hover:not(:disabled)]:shadow-[0_10px_24px_#1b285026]!"
            disabled={busy}
          >
            {busy ? "Signing in…" : "Sign in"}
          </button>
          <p className="mt-4">
            New here?{" "}
            <Link className="underline" href="/membership">
              Become a member
            </Link>
          </p>
        </form>
      ) : (
        <>
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div>
              <h2>Welcome, {member.details.fullName}</h2>
              <p>
                {member.details.email} · {member.details.district},{" "}
                {member.details.state}
              </p>
            </div>
            <button
              className="btn rounded-[8px]! [background:var(--orange-dark)]! shadow-[0_6px_0_#1b285010]! gap-4! [&:hover:not(:disabled)]:[background:var(--navy-dark)]! [&:hover:not(:disabled)]:shadow-[0_10px_24px_#1b285026]!"
              disabled={busy}
              onClick={async () => {
                try {
                  await api("/api/members/logout", {});
                  setMember(null);
                  setReceipt(null);
                  setMessage("");
                } catch (e) {
                  setMessage((e as Error).message);
                }
              }}
            >
              Sign out
            </button>
          </div>
          {!member.active && (
            <div className="panel grid gap-4 rounded-[12px]! border-[var(--line)]! shadow-[0_6px_20px_#1b285004]! [a&]:no-underline! [a&]:[transition:transform_0.25s,_border-color_0.25s,_box-shadow_0.25s]! [a&:hover]:[transform:translateY(-5px)]! [a&:hover]:border-[var(--orange)]! [a&:hover]:shadow-[0_16px_35px_#1b285012]!">
              <h3>Bring your membership to life</h3>
              <p>
                Your registration is complete. Activate your{" "}
                {membershipPlans[member.plan].name} with a{" "}
                {money(membershipPlans[member.plan].amount)} membership
                contribution.
              </p>
              <div className="flex flex-wrap gap-3">
                <button
                  className="btn rounded-[8px]! [background:var(--orange-dark)]! shadow-[0_6px_0_#1b285010]! gap-4! [&:hover:not(:disabled)]:[background:var(--navy-dark)]! [&:hover:not(:disabled)]:shadow-[0_10px_24px_#1b285026]!"
                  disabled={busy}
                  onClick={async () => {
                    setBusy(true);
                    setMessage("");
                    try {
                      const order = await api<CheckoutOrder>(
                        "/api/contributions/membership",
                        {},
                      );
                      await checkout(order, member.details);
                      await refresh();
                      setMessage(
                        "Your membership is now active. Your certificate is ready.",
                      );
                    } catch (e) {
                      setMessage((e as Error).message);
                    } finally {
                      setBusy(false);
                    }
                  }}
                >
                  Complete membership contribution
                </button>
                <button
                  className="btn rounded-[8px]! [background:var(--orange-dark)]! shadow-[0_6px_0_#1b285010]! gap-4! [&:hover:not(:disabled)]:[background:var(--navy-dark)]! [&:hover:not(:disabled)]:shadow-[0_10px_24px_#1b285026]!"
                  disabled={busy}
                  onClick={async () => {
                    setBusy(true);
                    try {
                      await refresh();
                      setMessage("Membership status refreshed.");
                    } catch (e) {
                      setMessage((e as Error).message);
                    } finally {
                      setBusy(false);
                    }
                  }}
                >
                  Refresh payment status
                </button>
              </div>
            </div>
          )}
          <div className="grid items-start gap-7 lg:grid-cols-2">
            <div className="grid gap-4">
              <article className="membership-card">
                <div className="flex items-start justify-between gap-4">
                  <img
                    src="/images/PVHRO-Logo.png"
                    alt="PV-HRO"
                    width="64"
                    height="64"
                    className="rounded-full bg-white p-1"
                  />
                  <span className="membership-badge">
                    {member.active
                      ? "ACTIVE MEMBER"
                      : "REGISTERED · PAYMENT PENDING"}
                  </span>
                </div>
                <p className="mt-7 text-xs uppercase tracking-widest">
                  {membershipPlans[member.plan].name}
                </p>
                <h3 className="mt-2 break-words !text-white">
                  {member.details.fullName}
                </h3>
                <p>
                  {member.details.district}, {member.details.state}
                </p>
                <p className="mt-5 break-all font-mono text-xs">{member.id}</p>
                <div className="mt-5 flex justify-between border-t border-white/25 pt-4 text-xs">
                  <span>Joined {date(member.createdAt)}</span>
                  <span>PV-HRO</span>
                </div>
              </article>
              <button
                className="btn w-fit rounded-[8px]! [background:var(--orange-dark)]! shadow-[0_6px_0_#1b285010]! gap-4! [&:hover:not(:disabled)]:[background:var(--navy-dark)]! [&:hover:not(:disabled)]:shadow-[0_10px_24px_#1b285026]!"
                onClick={() =>
                  downloadSvg(
                    `membership-card-${member.id}`,
                    "MEMBERSHIP CARD",
                    [
                      ...wrapLine(member.details.fullName),
                      membershipPlans[member.plan].name,
                      ...wrapLine(
                        `${member.details.district}, ${member.details.state}`,
                      ),
                      member.id,
                      `Registered: ${date(member.createdAt)}`,
                      member.active
                        ? "Status: Active"
                        : "Status: Registered / payment pending",
                      "Organization membership only; not government ID.",
                    ],
                  )
                }
              >
                Download membership card
              </button>
            </div>
            <div className="grid gap-4">
              <article className="membership-certificate">
                <p className="eyebrow flex! items-center! gap-2.5! tracking-[0.15em]! [&::before]:[content:'']! [&::before]:w-5! [&::before]:h-0.5! [&::before]:shrink-0! [&::before]:[background:var(--orange)]!">
                  People&apos;s Voice Human Rights Organization
                </p>
                <h3 className="mt-5">Certificate of Membership</h3>
                {member.active ? (
                  <>
                    <p className="mt-5 text-sm">This is to acknowledge</p>
                    <p className="my-5 break-words font-serif text-3xl text-[#273866]">
                      {member.details.fullName}
                    </p>
                    <p>as a member of our community through</p>
                    <p className="my-3 font-semibold">
                      {membershipPlans[member.plan].name}
                    </p>
                    <p className="text-sm">
                      United in our commitment to dignity, equality and justice.
                    </p>
                    <p className="mt-5 break-all font-mono text-xs">
                      {member.id}
                    </p>
                    <p className="text-xs">
                      Registered {date(member.createdAt)}
                    </p>
                    <p className="mt-5 text-xs">Digitally issued by PV-HRO</p>
                  </>
                ) : (
                  <p className="py-12">
                    Your certificate will be available here once your membership
                    contribution is confirmed.
                  </p>
                )}
              </article>
              <button
                className="btn w-fit rounded-[8px]! [background:var(--orange-dark)]! shadow-[0_6px_0_#1b285010]! gap-4! [&:hover:not(:disabled)]:[background:var(--navy-dark)]! [&:hover:not(:disabled)]:shadow-[0_10px_24px_#1b285026]!"
                disabled={!member.active}
                onClick={() =>
                  downloadSvg(
                    `membership-certificate-${member.id}`,
                    "CERTIFICATE OF MEMBERSHIP",
                    [
                      "This is to acknowledge",
                      ...wrapLine(member.details.fullName, 75),
                      "as a member through",
                      membershipPlans[member.plan].name,
                      "United for dignity, equality and justice.",
                      member.id,
                      `Registered: ${date(member.createdAt)}`,
                      "Digitally issued by PV-HRO",
                    ],
                    true,
                  )
                }
              >
                Download certificate
              </button>
            </div>
          </div>
          <div className="panel rounded-[12px]! border-[var(--line)]! shadow-[0_6px_20px_#1b285004]! [a&]:no-underline! [a&]:[transition:transform_0.25s,_border-color_0.25s,_box-shadow_0.25s]! [a&:hover]:[transform:translateY(-5px)]! [a&:hover]:border-[var(--orange)]! [a&:hover]:shadow-[0_16px_35px_#1b285012]!">
            <div className="flex flex-wrap justify-between gap-3">
              <h3>Your contributions</h3>
              <Link className="underline" href="/donate">
                Make a donation
              </Link>
            </div>
            <div className="mt-4 overflow-auto">
              <table className="w-full text-left">
                <thead>
                  <tr>
                    <th>Date</th>
                    <th>Purpose</th>
                    <th>Amount</th>
                    <th>Status</th>
                    <th>Receipt</th>
                  </tr>
                </thead>
                <tbody>
                  {member.contributions.map((c) => (
                    <tr key={c.id}>
                      <td>{date(c.createdAt)}</td>
                      <td>
                        {c.kind === "MEMBERSHIP"
                          ? "Membership contribution"
                          : "Donation"}
                      </td>
                      <td>{money(c.amount)}</td>
                      <td>{c.status}</td>
                      <td>
                        {c.status === "PAID" ? (
                          <button
                            className="underline"
                            onClick={async () => {
                              try {
                                setReceipt(
                                  await api<ReceiptData>(
                                    `/api/contributions/member-receipt/${c.id}`,
                                  ),
                                );
                              } catch (e) {
                                setMessage((e as Error).message);
                              }
                            }}
                          >
                            View receipt
                          </button>
                        ) : (
                          "Awaiting payment"
                        )}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
              {!member.contributions.length && (
                <p className="mt-4">Your contributions will appear here.</p>
              )}
            </div>
          </div>
          {receipt && (
            <div className="mx-auto w-full max-w-lg">
              <Receipt key={receipt.id} receipt={receipt} />
            </div>
          )}
        </>
      )}
    </section>
  );
}
