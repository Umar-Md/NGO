"use client";
import { useState } from "react";
import { requestTopics } from "@pv/shared";
export function RequestForm({ kind }: { kind: string }) {
  const [status, setStatus] = useState("");
  const [busy, setBusy] = useState(false);
  return (
    <form
      className="panel max-w-2xl rounded-[12px]! border-[var(--line)]! shadow-[0_6px_20px_#1b285004]! [a&]:no-underline! [a&]:[transition:transform_0.25s,_border-color_0.25s,_box-shadow_0.25s]! [a&:hover]:[transform:translateY(-5px)]! [a&:hover]:border-[var(--orange)]! [a&:hover]:shadow-[0_16px_35px_#1b285012]!"
      onSubmit={async (e) => {
        e.preventDefault();
        setBusy(true);
        setStatus("");
        const f = new FormData(e.currentTarget);
        try {
          const res = await fetch("/api/requests", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({
              ...Object.fromEntries(f),
              kind,
              consent: f.has("consent"),
              safeToCall: f.get("safeToCall") === "yes",
            }),
          });
          const data = await res.json();
          setStatus(
            res.ok
              ? "Reference: " + data.id
              : "Unable to submit. Check the fields or try later.",
          );
        } catch {
          setStatus("Connection unavailable. Try again later.");
        } finally {
          setBusy(false);
        }
      }}
    >
      {kind === "case-study" && (
        <label className="field">
          Case-study title
          <input name="studyTitle" required minLength={3} maxLength={150} />
        </label>
      )}
      <label className="field">
        Name (optional)
        <input name="name" maxLength={100} />
      </label>
      <label className="field">
        Phone
        <input name="phone" type="tel" pattern="[0-9]{10}" required />
      </label>
      <label className="field">
        Preferred language
        <select name="language" required>
          {["English", "Hindi", "Telugu", "Urdu"].map((x) => (
            <option key={x}>{x}</option>
          ))}
        </select>
      </label>
      <div className="grid gap-4 sm:grid-cols-2">
        <label className="field">
          State
          <input name="state" required maxLength={100} />
        </label>
        <label className="field">
          District
          <input name="district" required maxLength={100} />
        </label>
      </div>
      <label className="field">
        Issue category
        <select name="topic" required>
          {requestTopics.map((x) => (
            <option key={x}>{x}</option>
          ))}
        </select>
      </label>
      {kind === "case-study" && (
        <>
          {[
            ["observations", "Observations and social impact", true],
            ["actionTaken", "Action already taken (optional)", false],
            ["recommendations", "Recommendations and support requested", true],
          ].map(([name, label, required]) => (
            <label className="field" key={String(name)}>
              {String(label)}
              <textarea
                name={String(name)}
                required={Boolean(required)}
                maxLength={1000}
              />
            </label>
          ))}
        </>
      )}
      <label className="field">
        Brief description (avoid sensitive details)
        <textarea name="description" maxLength={600} required />
      </label>
      <label className="field">
        Is it safe to call?
        <select name="safeToCall">
          <option value="no">No</option>
          <option value="yes">Yes</option>
        </select>
      </label>
      <label className="field">
        Safe time or contact preference
        <input name="safeTime" maxLength={100} />
      </label>
      <label className="field">
        Preferred contact method
        <select name="contactMethod" required>
          <option>Phone call</option>
          <option>SMS</option>
          <option>WhatsApp</option>
        </select>
      </label>
      <label className="flex gap-2 items-start">
        <input type="checkbox" name="consent" required />I agree that PV-HRO may
        use this information to respond to my request.
      </label>
      <button
        className="btn mt-4 rounded-[8px]! [background:var(--orange-dark)]! shadow-[0_6px_0_#1b285010]! gap-4! [&:hover:not(:disabled)]:[background:var(--navy-dark)]! [&:hover:not(:disabled)]:shadow-[0_10px_24px_#1b285026]!"
        disabled={busy}
      >
        {busy ? "Submitting…" : "Submit request"}
      </button>
      <p role="status">{status}</p>
    </form>
  );
}
