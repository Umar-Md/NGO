"use client";

import { useState } from "react";
import { AdminNavigation } from "../../components/AdminNavigation";
import { requestKinds } from "@pv/shared";

type RequestStatus =
  "NEW" | "TRIAGE" | "IN_PROGRESS" | "REFERRED" | "RESOLVED" | "CLOSED";
type RequestRow = {
  id: string;
  kind: string;
  status: RequestStatus;
  assignedTo: string | null;
  createdAt: string;
  updatedAt: string;
};
type RequestDetails = RequestRow & {
  details: Record<string, unknown>;
  notes: { id: string; createdAt: string; content: string }[];
};

const statuses: RequestStatus[] = [
  "NEW",
  "TRIAGE",
  "IN_PROGRESS",
  "REFERRED",
  "RESOLVED",
  "CLOSED",
];

export default function Admin() {
  const [rows, setRows] = useState<RequestRow[]>([]);
  const [selected, setSelected] = useState<RequestDetails | null>(null);
  const [message, setMessage] = useState("");
  const [busy, setBusy] = useState(false);
  const [kind, setKind] = useState("");

  async function loadRequests(selectedKind = kind) {
    const response = await fetch(
      `/api/admin/requests${selectedKind ? `?kind=${encodeURIComponent(selectedKind)}` : ""}`,
    );
    if (!response.ok) throw new Error("Unable to load requests");
    setRows(await response.json());
  }

  async function openRequest(id: string) {
    setMessage("");
    try {
      const response = await fetch(`/api/admin/requests/${id}`);
      if (!response.ok) throw new Error("Unable to open request");
      setSelected(await response.json());
    } catch {
      setMessage("Unable to load request details. Please try again.");
    }
  }

  return (
    <section className="wrap grid gap-6">
      <h1>Administration</h1>
      <AdminNavigation />
      <form
        className="panel max-w-md rounded-[12px]! border-[var(--line)]! shadow-[0_6px_20px_#1b285004]! [a&]:no-underline! [a&]:[transition:transform_0.25s,_border-color_0.25s,_box-shadow_0.25s]! [a&:hover]:[transform:translateY(-5px)]! [a&:hover]:border-[var(--orange)]! [a&:hover]:shadow-[0_16px_35px_#1b285012]!"
        onSubmit={async (event) => {
          event.preventDefault();
          setBusy(true);
          setMessage("");
          try {
            const response = await fetch("/api/admin/login", {
              method: "POST",
              headers: { "Content-Type": "application/json" },
              body: JSON.stringify(
                Object.fromEntries(new FormData(event.currentTarget)),
              ),
            });
            if (!response.ok) {
              setMessage("Login failed. Check your credentials and code.");
              return;
            }
            await loadRequests();
            setMessage("Signed in");
          } catch {
            setMessage("Unable to sign in or load requests. Please try again.");
          } finally {
            setBusy(false);
          }
        }}
      >
        <label className="field">
          Email
          <input name="email" type="email" required autoComplete="username" />
        </label>
        <label className="field">
          Password
          <input
            name="password"
            type="password"
            required
            autoComplete="current-password"
          />
        </label>
        <label className="field">
          Authenticator code
          <input name="otp" inputMode="numeric" pattern="[0-9]{6}" required />
        </label>
        <button
          className="btn rounded-[8px]! [background:var(--orange-dark)]! shadow-[0_6px_0_#1b285010]! gap-4! [&:hover:not(:disabled)]:[background:var(--navy-dark)]! [&:hover:not(:disabled)]:shadow-[0_10px_24px_#1b285026]!"
          disabled={busy}
        >
          {busy ? "Signing in…" : "Sign in"}
        </button>
      </form>

      <p role="status">{message}</p>
      <button
        className="btn w-fit rounded-[8px]! [background:var(--orange-dark)]! shadow-[0_6px_0_#1b285010]! gap-4! [&:hover:not(:disabled)]:[background:var(--navy-dark)]! [&:hover:not(:disabled)]:shadow-[0_10px_24px_#1b285026]!"
        onClick={async () => {
          try {
            await fetch("/api/admin/logout", {
              method: "POST",
              headers: { "Content-Type": "application/json" },
              body: "{}",
            });
            setRows([]);
            setSelected(null);
            setMessage("Signed out");
          } catch {
            setMessage("Unable to sign out. Please try again.");
          }
        }}
      >
        Sign out
      </button>

      <div className="overflow-auto">
        <label className="field max-w-md">
          Request type
          <select
            value={kind}
            onChange={async (event) => {
              const selectedKind = event.target.value;
              setKind(selectedKind);
              setSelected(null);
              try {
                await loadRequests(selectedKind);
                setMessage("");
              } catch {
                setMessage("Sign in to load requests, or try again.");
              }
            }}
          >
            <option value="">All requests</option>
            {[...requestKinds, "member-alert"].map((value) => (
              <option key={value} value={value}>
                {value === "member-alert"
                  ? "Member red alerts"
                  : value === "case-study"
                    ? "Case-study reports"
                    : value}
              </option>
            ))}
          </select>
        </label>
        <table className="w-full text-left">
          <thead>
            <tr>
              <th>Reference</th>
              <th>Type</th>
              <th>Status</th>
              <th>Assigned to</th>
              <th>Received</th>
              <th>Action</th>
            </tr>
          </thead>
          <tbody>
            {rows.map((request) => (
              <tr key={request.id}>
                <td>{request.id}</td>
                <td>{request.kind}</td>
                <td>{request.status}</td>
                <td>{request.assignedTo || "Unassigned"}</td>
                <td>{new Date(request.createdAt).toLocaleString()}</td>
                <td>
                  <button
                    className="underline"
                    onClick={() => void openRequest(request.id)}
                  >
                    Open
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {selected && (
        <section
          className="panel grid gap-4 rounded-[12px]! border-[var(--line)]! shadow-[0_6px_20px_#1b285004]! [a&]:no-underline! [a&]:[transition:transform_0.25s,_border-color_0.25s,_box-shadow_0.25s]! [a&:hover]:[transform:translateY(-5px)]! [a&:hover]:border-[var(--orange)]! [a&:hover]:shadow-[0_16px_35px_#1b285012]!"
          aria-labelledby="request-heading"
        >
          <h2 id="request-heading">Request {selected.id}</h2>
          <dl className="grid gap-3 sm:grid-cols-2">
            {Object.entries(selected.details).map(([field, value]) => (
              <div key={field}>
                <dt className="font-semibold">{field}</dt>
                <dd className="break-words">
                  {typeof value === "boolean" ? String(value) : String(value)}
                </dd>
              </div>
            ))}
          </dl>
          <form
            className="grid gap-4"
            onSubmit={async (event) => {
              event.preventDefault();
              const formElement = event.currentTarget;
              setBusy(true);
              setMessage("");
              const form = new FormData(formElement);
              try {
                const response = await fetch(
                  `/api/admin/requests/${selected.id}`,
                  {
                    method: "PATCH",
                    headers: { "Content-Type": "application/json" },
                    body: JSON.stringify({
                      status: form.get("status"),
                      assignedTo: form.get("assignedTo") || null,
                      note: form.get("note") || undefined,
                    }),
                  },
                );
                if (!response.ok) {
                  setMessage("Unable to update request. Please try again.");
                  return;
                }
                await Promise.all([loadRequests(), openRequest(selected.id)]);
                setMessage("Request updated");
                formElement.reset();
              } catch {
                setMessage("Unable to update request. Please try again.");
              } finally {
                setBusy(false);
              }
            }}
          >
            <label className="field">
              Status
              <select name="status" defaultValue={selected.status}>
                {statuses.map((status) => (
                  <option key={status}>{status}</option>
                ))}
              </select>
            </label>
            <label className="field">
              Assigned staff member
              <input
                name="assignedTo"
                defaultValue={selected.assignedTo ?? ""}
                maxLength={100}
              />
            </label>
            <label className="field">
              Internal note
              <textarea name="note" maxLength={1000} />
            </label>
            <div className="grid gap-2">
              <h3>Internal notes</h3>
              {selected.notes.length ? (
                selected.notes.map((note) => (
                  <p key={note.id}>
                    <time dateTime={note.createdAt}>
                      {new Date(note.createdAt).toLocaleString()}
                    </time>
                    {": "}
                    {note.content}
                  </p>
                ))
              ) : (
                <p>No internal notes yet.</p>
              )}
            </div>
            <button
              className="btn w-fit rounded-[8px]! [background:var(--orange-dark)]! shadow-[0_6px_0_#1b285010]! gap-4! [&:hover:not(:disabled)]:[background:var(--navy-dark)]! [&:hover:not(:disabled)]:shadow-[0_10px_24px_#1b285026]!"
              disabled={busy}
            >
              {busy ? "Saving…" : "Save request"}
            </button>
          </form>
        </section>
      )}
    </section>
  );
}
