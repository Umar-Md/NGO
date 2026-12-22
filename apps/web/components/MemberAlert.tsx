"use client";
import { useEffect, useState } from "react";
import Link from "next/link";
import { api } from "../lib/payments";
export function MemberAlert() {
  const [signedIn, setSignedIn] = useState(false),
    [loading, setLoading] = useState(true),
    [busy, setBusy] = useState(false),
    [message, setMessage] = useState("");
  useEffect(() => {
    api("/api/members/me")
      .then(() => setSignedIn(true))
      .catch(() => setSignedIn(false))
      .finally(() => setLoading(false));
  }, []);
  if (loading) return <p role="status">Checking your member session...</p>;
  if (!signedIn)
    return (
      <div className="panel grid gap-3 rounded-[12px]! border-[var(--line)]! shadow-[0_6px_20px_#1b285004]! [a&]:no-underline! [a&]:[transition:transform_0.25s,_border-color_0.25s,_box-shadow_0.25s]! [a&:hover]:[transform:translateY(-5px)]! [a&:hover]:border-[var(--orange)]! [a&:hover]:shadow-[0_16px_35px_#1b285012]!">
        <h3>Sign in to submit a member alert</h3>
        <p>
          Member alerts are private requests to the PV-HRO administration team.
        </p>
        <Link
          className="btn w-fit rounded-[8px]! [background:var(--orange-dark)]! shadow-[0_6px_0_#1b285010]! gap-4! [&:hover:not(:disabled)]:[background:var(--navy-dark)]! [&:hover:not(:disabled)]:shadow-[0_10px_24px_#1b285026]!"
          href="/profile"
        >
          Sign in to your profile
        </Link>
        <p>
          You can also{" "}
          <Link className="underline" href="/get-help">
            request guidance without a member account
          </Link>
          .
        </p>
      </div>
    );
  return (
    <form
      className="panel max-w-2xl rounded-[12px]! border-[var(--line)]! shadow-[0_6px_20px_#1b285004]! [a&]:no-underline! [a&]:[transition:transform_0.25s,_border-color_0.25s,_box-shadow_0.25s]! [a&:hover]:[transform:translateY(-5px)]! [a&:hover]:border-[var(--orange)]! [a&:hover]:shadow-[0_16px_35px_#1b285012]!"
      onSubmit={async (e) => {
        e.preventDefault();
        const form = e.currentTarget;
        const f = new FormData(form);
        setBusy(true);
        setMessage("");
        try {
          const result = await api<{ id: string }>("/api/members/alerts", {
            subject: f.get("subject"),
            description: f.get("description"),
            urgency: f.get("urgency"),
            safeToCall: f.has("safeToCall"),
            consent: f.has("consent"),
          });
          setMessage(
            `Alert received for review. Reference: ${result.id}. This is not emergency dispatch.`,
          );
          form.reset();
        } catch (error) {
          setMessage((error as Error).message);
        } finally {
          setBusy(false);
        }
      }}
    >
      <label className="field">
        Alert subject
        <input name="subject" minLength={5} maxLength={150} required />
      </label>
      <label className="field">
        Priority
        <select name="urgency">
          <option value="STANDARD">Standard review</option>
          <option value="URGENT">Urgent review requested</option>
        </select>
      </label>
      <label className="field">
        What happened, and what support do you need?
        <textarea name="description" minLength={10} maxLength={1500} required />
      </label>
      <label className="my-4 flex gap-3">
        <input type="checkbox" name="safeToCall" />
        It is safe to call my registered mobile number.
      </label>
      <label className="my-4 flex gap-3">
        <input type="checkbox" name="consent" required />I consent to using my
        registered contact details to review and respond to this alert.
      </label>
      <button
        className="btn rounded-[8px]! [background:var(--orange-dark)]! shadow-[0_6px_0_#1b285010]! gap-4! [&:hover:not(:disabled)]:[background:var(--navy-dark)]! [&:hover:not(:disabled)]:shadow-[0_10px_24px_#1b285026]!"
        disabled={busy}
      >
        {busy ? "Submitting..." : "Submit private member alert"}
      </button>
      <p className="mt-4 break-words" role="status">
        {message}
      </p>
    </form>
  );
}
