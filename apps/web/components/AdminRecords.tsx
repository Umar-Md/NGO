"use client";
import { useEffect, useState } from "react";
import Link from "next/link";
import { AdminNavigation } from "./AdminNavigation";
import { api } from "../lib/payments";
import { date, money } from "../lib/documents";
type Row = {
  id: string;
  memberId?: string;
  plan?: string;
  active?: boolean;
  status?: string;
  amount?: number;
  createdAt: string;
  paymentId?: string;
  details: {
    fullName: string;
    phone: string;
    email: string;
    occupation: string;
    message?: string;
    state?: string;
    district?: string;
  };
};
export function AdminRecords({
  title,
  endpoint,
  members = false,
}: {
  title: string;
  endpoint: string;
  members?: boolean;
}) {
  const [rows, setRows] = useState<Row[]>([]),
    [message, setMessage] = useState(""),
    [busy, setBusy] = useState(true),
    [search, setSearch] = useState("");
  async function load() {
    setBusy(true);
    setMessage("");
    try {
      setRows(await api<Row[]>(endpoint));
    } catch (e) {
      setRows([]);
      setMessage((e as Error).message);
    } finally {
      setBusy(false);
    }
  }
  useEffect(() => {
    void load();
  }, [endpoint]);
  const filtered = rows.filter((r) =>
    `${r.id} ${r.memberId || ""} ${r.details.fullName} ${r.details.email} ${r.details.phone} ${r.status || ""}`
      .toLowerCase()
      .includes(search.toLowerCase()),
  );
  return (
    <section className="wrap grid gap-6">
      <p className="eyebrow flex! items-center! gap-2.5! tracking-[0.15em]! [&::before]:[content:'']! [&::before]:w-5! [&::before]:h-0.5! [&::before]:shrink-0! [&::before]:[background:var(--orange)]!">
        Administration
      </p>
      <h1>{title}</h1>
      <AdminNavigation />
      <p role="status">{message}</p>
      {message && (
        <Link href="/admin" className="underline">
          Sign in to administration
        </Link>
      )}
      <div className="flex flex-wrap items-end gap-4">
        <label className="field grow">
          Search these records
          <input
            type="search"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Name, email, mobile, reference or status"
          />
        </label>
        <button
          className="btn mb-4 rounded-[8px]! [background:var(--orange-dark)]! shadow-[0_6px_0_#1b285010]! gap-4! [&:hover:not(:disabled)]:[background:var(--navy-dark)]! [&:hover:not(:disabled)]:shadow-[0_10px_24px_#1b285026]!"
          onClick={() => void load()}
          disabled={busy}
        >
          {busy ? "Loading…" : "Refresh"}
        </button>
      </div>
      <p className="text-sm">
        {filtered.length} records shown · Up to 500 most recent records. Pending
        entries have not been confirmed as received.
      </p>
      <div className="panel overflow-auto rounded-[12px]! border-[var(--line)]! shadow-[0_6px_20px_#1b285004]! [a&]:no-underline! [a&]:[transition:transform_0.25s,_border-color_0.25s,_box-shadow_0.25s]! [a&:hover]:[transform:translateY(-5px)]! [a&:hover]:border-[var(--orange)]! [a&:hover]:shadow-[0_16px_35px_#1b285012]!">
        <table className="w-full text-left text-sm">
          <thead>
            <tr>
              <th>Reference / date</th>
              <th>Full name</th>
              <th>Contact</th>
              <th>Occupation</th>
              {members ? (
                <>
                  <th>Membership</th>
                  <th>Location</th>
                </>
              ) : (
                <>
                  <th>Amount / status</th>
                  <th>Donor message</th>
                  <th>Payment reference</th>
                </>
              )}
            </tr>
          </thead>
          <tbody>
            {filtered.map((r) => (
              <tr key={r.id}>
                <td>
                  <span className="block max-w-48 break-all font-mono text-xs">
                    {r.id}
                  </span>
                  {date(r.createdAt)}
                  {r.memberId && (
                    <span className="block max-w-48 break-all text-xs">
                      Member: {r.memberId}
                    </span>
                  )}
                </td>
                <td>{r.details.fullName}</td>
                <td>
                  <span className="block">{r.details.phone}</span>
                  {r.details.email}
                </td>
                <td>{r.details.occupation}</td>
                {members ? (
                  <>
                    <td>
                      {r.plan}
                      <br />
                      {r.active ? "Active" : "Contribution pending"}
                    </td>
                    <td>
                      {r.details.district}, {r.details.state}
                    </td>
                  </>
                ) : (
                  <>
                    <td>
                      {money(r.amount || 0)}
                      <br />
                      {r.status}
                    </td>
                    <td className="min-w-48 whitespace-pre-wrap break-words">
                      {r.details.message || "—"}
                    </td>
                    <td className="font-mono text-xs">
                      {r.paymentId || "Not paid"}
                    </td>
                  </>
                )}
              </tr>
            ))}
          </tbody>
        </table>
        {!busy && !message && !filtered.length && (
          <p className="p-4">No matching records.</p>
        )}
      </div>
    </section>
  );
}
