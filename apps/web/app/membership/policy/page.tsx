import Link from "next/link";
import { PublishedContent } from "../../../components/PublishedContent";
import { membershipPlans } from "@pv/shared";
import { money } from "../../../lib/documents";
export const metadata = { title: "Membership authentication & conduct" };
export default function Page() {
  return (
    <article className="wrap grid gap-7">
      <p className="section-label inline-flex w-fit rounded-full border border-brand-line bg-brand-paper/80 px-3 py-1 text-xs leading-5 font-medium tracking-normal text-brand-muted">
        Membership information
      </p>
      <h1>Membership authentication &amp; conduct</h1>
      <section className="panel grid gap-4 rounded-xl border-brand-line shadow-[0_6px_20px_#1b285004]">
        <h2>How registration works</h2>
        <ol className="list-decimal space-y-3 pl-5">
          <li>
            Provide your name, mobile number, email, occupation and location,
            create a password and consent to using these details for membership.
          </li>
          <li>
            Select {membershipPlans.DISTRICT.name} (
            {money(membershipPlans.DISTRICT.amount)}) or{" "}
            {membershipPlans.STATE.name} ({money(membershipPlans.STATE.amount)}
            ).
          </li>
          <li>
            Your account and registered-status digital card are created after
            successful registration.
          </li>
          <li>
            Complete the membership contribution through Razorpay. The server
            confirms captured payment before activating membership and enabling
            the certificate.
          </li>
          <li>
            Use your profile to retrieve your membership documents and
            contribution receipts.
          </li>
        </ol>
      </section>
      <section className="panel grid gap-3 rounded-xl border-brand-line shadow-[0_6px_20px_#1b285004]">
        <h2>Understanding your card</h2>
        <p>
          A card identifies an organisational membership. It is not
          government-issued identification, a police credential, professional
          accreditation or authorisation to investigate, demand money or
          exercise statutory powers.
        </p>
        <p>
          Payment confirmation does not itself verify a person's identity or
          authorise them to represent PV-HRO publicly. Confirm a claimed
          appointment through the{" "}
          <Link className="underline" href="/members">
            public representative directory
          </Link>{" "}
          or{" "}
          <Link className="underline" href="/contact">
            contact the organisation
          </Link>
          .
        </p>
      </section>
      <section className="grid gap-4">
        <h2>Approved membership policies</h2>
        <PublishedContent
          kind="policy"
          tag="membership"
          empty="The full approved membership, welfare-allocation and authentication policy has not yet been published. Contact PV-HRO for these terms before relying on any additional benefits."
        />
      </section>
      <p>
        Membership contributions and voluntary donations do not purchase a
        complaint outcome. Guidance requests remain free. Review the{" "}
        <Link className="underline" href="/terms">
          website terms
        </Link>{" "}
        and{" "}
        <Link className="underline" href="/privacy">
          privacy information
        </Link>
        .
      </p>
      <Link
        className="btn w-fit rounded-lg bg-brand-action shadow-[0_6px_0_#1b285010] gap-4 hover:not-disabled:bg-brand-ink hover:not-disabled:shadow-[0_10px_24px_#1b285026]"
        href="/register"
      >
        Choose your membership
      </Link>
    </article>
  );
}
