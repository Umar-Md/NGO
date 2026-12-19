"use client";
import { useState } from "react";
export default function Admin() {
  const [rows, setRows] = useState<
    { id: string; kind: string; createdAt: string }[]
  >([]);
  const [message, setMessage] = useState("");
  return (
    <section className="wrap grid gap-6">
      <h1>Administration</h1>
      <form
        className="panel max-w-md"
        onSubmit={async (e) => {
          e.preventDefault();
          try {
            const r = await fetch("/api/admin/login", {
              method: "POST",
              headers: { "Content-Type": "application/json" },
              body: JSON.stringify(
                Object.fromEntries(new FormData(e.currentTarget)),
              ),
            });
            if (!r.ok) {
              setMessage("Login failed");
              return;
            }
            const q = await fetch("/api/admin/requests");
            if (q.ok) {
              setRows(await q.json());
              setMessage("Signed in");
            } else setMessage("Unable to load requests");
          } catch {
            setMessage("Connection failed");
          }
        }}
      >
        <label className="field">
          Email
          <input name="email" type="email" required />
        </label>
        <label className="field">
          Password
          <input name="password" type="password" required />
        </label>
        <label className="field">
          Authenticator code
          <input name="otp" inputMode="numeric" required />
        </label>
        <button className="btn">Sign in</button>
      </form>
      <p role="status">{message}</p>
      <button
        className="btn w-fit"
        onClick={async () => {
          await fetch("/api/admin/logout", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: "{}",
          });
          setRows([]);
          setMessage("Signed out");
        }}
      >
        Sign out
      </button>
      <div className="overflow-auto">
        <table className="w-full text-left">
          <thead>
            <tr>
              <th>Reference</th>
              <th>Type</th>
              <th>Received</th>
            </tr>
          </thead>
          <tbody>
            {rows.map((r) => (
              <tr key={r.id}>
                <td>{r.id}</td>
                <td>{r.kind}</td>
                <td>{r.createdAt}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );
}
