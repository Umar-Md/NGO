"use client";
import { useState } from "react";
import { CardIcon } from "./CardIcon";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { membershipPlans } from "@pv/shared";
import { api } from "../lib/payments";
import { money } from "../lib/documents";
export function MembershipForm() {
  const router = useRouter();
  const [plan, setPlan] = useState<keyof typeof membershipPlans>("DISTRICT"),
    [busy, setBusy] = useState(false),
    [message, setMessage] = useState("");
  return (
    <div className="grid gap-8 lg:grid-cols-[0.8fr_1.2fr]">
      <div className="grid content-start gap-5">
        <p>
          Become part of a community committed to dignity, equality and justice.
          Your membership contribution supports our shared mission.
        </p>
        <fieldset className="grid gap-4">
          <legend className="mb-3 font-semibold">Choose your membership</legend>
          {(
            Object.keys(membershipPlans) as (keyof typeof membershipPlans)[]
          ).map((key) => (
            <label
              key={key}
              className={`plan-card ${plan === key ? "selected" : ""} rounded-xl [&.selected]:bg-[#eef0f7]`}
            >
              <input
                type="radio"
                name="membership-plan"
                value={key}
                checked={plan === key}
                onChange={() => setPlan(key)}
              />
              <span>
                <span className="mb-3 inline-flex">
                  <CardIcon label={key === "DISTRICT" ? "District" : "State"} />
                </span>
                <span className="section-label block text-sm leading-6 font-medium tracking-normal text-brand-muted">
                  {key === "DISTRICT"
                    ? "Rooted in your community"
                    : "A wider circle of impact"}
                </span>
                <strong className="mt-2 block text-xl">
                  {membershipPlans[key].name}
                </strong>
                <span className="my-3 block font-serif text-2xl">
                  {money(membershipPlans[key].amount)}
                </span>
                <span className="text-sm">
                  {key === "DISTRICT"
                    ? "Support our mission at the district level."
                    : "Support our mission across your state."}
                </span>
                <span className="mt-3 block text-xs">
                  Membership contribution · Digital card &amp; certificate
                </span>
              </span>
            </label>
          ))}
        </fieldset>
        <p className="text-sm">
          Your digital card is created on registration. Complete your membership
          contribution to activate membership and unlock your certificate.
        </p>
        <Link className="underline" href="/login">
          Already registered? Login
        </Link>
      </div>
      <form
        className="panel rounded-xl border-brand-line shadow-[0_6px_20px_#1b285004]"
        onSubmit={async (event) => {
          event.preventDefault();
          setBusy(true);
          setMessage("");
          const data = Object.fromEntries(new FormData(event.currentTarget));
          try {
            await api("/api/members/register", {
              ...data,
              consent: true,
              plan,
            });
            router.push("/profile");
          } catch (e) {
            setMessage((e as Error).message);
          } finally {
            setBusy(false);
          }
        }}
      >
        <h3>Create your membership</h3>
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
            <input name="occupation" minLength={2} maxLength={120} required />
          </label>
          <label className="field">
            State
            <input
              name="state"
              autoComplete="address-level1"
              minLength={2}
              maxLength={100}
              required
            />
          </label>
          <label className="field">
            District
            <input
              name="district"
              autoComplete="address-level2"
              minLength={2}
              maxLength={100}
              required
            />
          </label>
        </div>
        <label className="field">
          Create password
          <input
            name="password"
            type="password"
            autoComplete="new-password"
            minLength={12}
            maxLength={128}
            required
          />
          <span className="text-xs font-normal">
            Use at least 12 characters.
          </span>
        </label>
        <label className="flex items-start gap-3 text-sm">
          <input className="mt-1" type="checkbox" name="consent" required />
          <span>
            I accept the{" "}
            <Link className="underline" href="/terms">
              terms
            </Link>{" "}
            and{" "}
            <Link className="underline" href="/privacy">
              privacy policy
            </Link>{" "}
            and consent to storing my membership details.
          </span>
        </label>
        <p role="status" className="mt-4">
          {message}
        </p>
        <button
          className="btn mt-4 w-full rounded-lg bg-brand-action shadow-[0_6px_0_#1b285010] gap-4 hover:not-disabled:bg-brand-ink hover:not-disabled:shadow-[0_10px_24px_#1b285026]"
          disabled={busy}
        >
          {busy ? "Creating your membership…" : "Register & get your card"}
        </button>
        <p className="mt-3 text-center text-xs">
          Complete your contribution securely from your profile.
        </p>
      </form>
    </div>
  );
}
