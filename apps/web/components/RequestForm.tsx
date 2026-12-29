"use client";
import { useState } from "react";
import { requestTopics } from "@pv/shared";
export function RequestForm({
  kind,
  allowContactType = false,
}: {
  kind: string;
  allowContactType?: boolean;
}) {
  const [contactType, setContactType] = useState(kind);
  const requestKind = allowContactType ? contactType : kind;
  const [status, setStatus] = useState("");
  const [busy, setBusy] = useState(false);
  return (
    <form
      className={`panel w-full rounded-xl border-brand-line shadow-[0_6px_20px_#1b285004] ${allowContactType ? "contact-landscape grid gap-3 p-4 [&_.field]:my-0 [&_.field]:gap-1.5 [&_.field]:text-[13px] [&_input:not([type=checkbox]):not([type=radio])]:min-h-11 [&_input:not([type=checkbox]):not([type=radio])]:px-3 [&_input:not([type=checkbox]):not([type=radio])]:py-2 [&_select]:min-h-11 [&_select]:px-3 [&_select]:py-2 [&_textarea]:px-3 [&_textarea]:py-2 sm:grid-cols-2 sm:p-5 sm:[&_input:not([type=checkbox]):not([type=radio])]:min-h-10 sm:[&_input:not([type=checkbox]):not([type=radio])]:text-sm sm:[&_select]:min-h-10 sm:[&_select]:text-sm lg:grid-cols-3 xl:grid-cols-4" : "max-w-2xl"}`}
      onSubmit={async (e) => {
        e.preventDefault();
        if (busy) return;
        setBusy(true);
        setStatus("");
        const f = new FormData(e.currentTarget);
        f.delete("request-type");
        try {
          const res = await fetch("/api/requests", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({
              ...Object.fromEntries(f),
              kind: requestKind,
              consent: f.has("consent"),
              safeToCall: f.get("safeToCall") === "yes",
            }),
          });
          const data = await res.json().catch(() => ({}));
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
      {allowContactType && (
        <fieldset className="mb-1 sm:col-span-full">
          <legend className="mb-2 text-sm font-semibold text-brand-ink">
            I&apos;m getting in touch for
          </legend>
          <div className="grid gap-3 sm:grid-cols-2">
            {[
              [
                "help",
                "Free guidance",
                "Support with a rights-related concern",
              ],
              [
                "contact",
                "General enquiry",
                "Questions, partnerships or other enquiries",
              ],
            ].map(([value, title, description]) => (
              <label key={value} className="relative cursor-pointer">
                <input
                  type="radio"
                  name="request-type"
                  disabled={busy}
                  value={value}
                  checked={contactType === value}
                  onChange={() => {
                    setContactType(value);
                    setStatus("");
                  }}
                  className="peer sr-only"
                />
                <span className="block h-full rounded-lg border border-brand-line bg-white px-3 py-2.5 transition-colors peer-checked:border-brand-navy peer-checked:bg-brand-light/65 peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-brand-orange">
                  <span className="block text-sm font-semibold text-brand-ink">
                    {title}
                  </span>
                  <span className="mt-1 block text-xs leading-5 text-brand-muted">
                    {description}
                  </span>
                </span>
              </label>
            ))}
          </div>
        </fieldset>
      )}
      {requestKind === "case-study" && (
        <label className="field">
          Case-study title
          <input name="studyTitle" required minLength={3} maxLength={150} />
        </label>
      )}
      <div className={allowContactType ? "contents" : ""}>
        <label className="field">
          Name (optional)
          <input name="name" autoComplete="name" maxLength={100} />
        </label>
        <label className="field">
          Phone
          <input
            name="phone"
            autoComplete="tel-national"
            inputMode="numeric"
            maxLength={10}
            type="tel"
            pattern="[0-9]{10}"
            required
          />
        </label>
      </div>
      <div className={allowContactType ? "contents" : ""}>
        <label className="field">
          Preferred language
          <select name="language" required>
            {["English", "Hindi", "Telugu", "Urdu"].map((x) => (
              <option key={x}>{x}</option>
            ))}
          </select>
        </label>
        <label className="field">
          Issue category
          <select name="topic" required>
            {requestTopics.map((x) => (
              <option key={x}>{x}</option>
            ))}
          </select>
        </label>
      </div>
      <div
        className={allowContactType ? "contents" : "grid gap-4 sm:grid-cols-2"}
      >
        <label className="field">
          State
          <input
            name="state"
            autoComplete="address-level1"
            required
            maxLength={100}
          />
        </label>
        <label className="field">
          District
          <input
            name="district"
            autoComplete="address-level2"
            required
            maxLength={100}
          />
        </label>
      </div>
      {requestKind === "case-study" && (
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
      <label
        className={
          allowContactType
            ? "field sm:col-span-full lg:col-span-2 lg:row-span-2"
            : "field"
        }
      >
        Brief description (avoid sensitive details)
        <textarea
          name="description"
          maxLength={600}
          required
          className={
            allowContactType
              ? "min-h-24 text-base sm:text-sm lg:h-full lg:min-h-28"
              : ""
          }
        />
      </label>
      <div className={allowContactType ? "contents" : ""}>
        <label className="field">
          Is it safe to call?
          <select name="safeToCall">
            <option value="no">No</option>
            <option value="yes">Yes</option>
          </select>
        </label>
        <label className="field">
          Preferred contact method
          <select name="contactMethod" required>
            <option>Phone call</option>
            <option>SMS</option>
            <option>WhatsApp</option>
          </select>
        </label>
      </div>
      <label className={allowContactType ? "field sm:col-span-full" : "field"}>
        Safe time or contact preference
        <input name="safeTime" maxLength={100} />
      </label>
      <label
        className={`flex items-start gap-3 text-xs leading-6 text-brand-muted ${allowContactType ? "sm:col-span-full lg:col-span-2 lg:self-center xl:col-span-3" : ""}`}
      >
        <input type="checkbox" name="consent" required className="mt-1" />I
        agree that PV-HRO may use this information to respond to my request.
      </label>
      <button
        className={`btn rounded-lg bg-brand-action shadow-[0_6px_0_#1b285010] gap-4 hover:not-disabled:bg-brand-ink hover:not-disabled:shadow-[0_10px_24px_#1b285026] ${allowContactType ? "min-h-10 py-2 text-sm sm:col-span-full lg:col-span-1" : "mt-4"}`}
        disabled={busy}
      >
        {busy ? "Submitting…" : "Submit request"}
      </button>
      <p
        role="status"
        className={allowContactType ? "empty:hidden sm:col-span-full" : ""}
      >
        {status}
      </p>
    </form>
  );
}
