import Link from "next/link";
import { PublishedContent } from "../../../components/PublishedContent";
import { membershipPlans } from "@pv/shared";
import { money } from "../../../lib/documents";
export const metadata = { title: "Membership authentication & conduct" };
export default function Page() {
  return (
    <article className="wrap grid gap-7">
      <p className="eyebrow flex! items-center! gap-2.5! tracking-[0.15em]! [&::before]:[content:'']! [&::before]:w-5! [&::before]:h-0.5! [&::before]:shrink-0! [&::before]:[background:var(--orange)]!">
        Membership information
      </p>
      <h1>Membership authentication &amp; conduct</h1>
      <section className="panel grid gap-4 rounded-[12px]! border-[var(--line)]! shadow-[0_6px_20px_#1b285004]! [a&]:no-underline! [a&]:[transition:transform_0.25s,_border-color_0.25s,_box-shadow_0.25s]! [a&:hover]:[transform:translateY(-5px)]! [a&:hover]:border-[var(--orange)]! [a&:hover]:shadow-[0_16px_35px_#1b285012]!">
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
      <section className="panel grid gap-3 rounded-[12px]! border-[var(--line)]! shadow-[0_6px_20px_#1b285004]! [a&]:no-underline! [a&]:[transition:transform_0.25s,_border-color_0.25s,_box-shadow_0.25s]! [a&:hover]:[transform:translateY(-5px)]! [a&:hover]:border-[var(--orange)]! [a&:hover]:shadow-[0_16px_35px_#1b285012]!">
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
        className="btn w-fit rounded-[8px]! [background:var(--orange-dark)]! shadow-[0_6px_0_#1b285010]! gap-4! [&:hover:not(:disabled)]:[background:var(--navy-dark)]! [&:hover:not(:disabled)]:shadow-[0_10px_24px_#1b285026]!"
        href="/membership"
      >
        Choose your membership
      </Link>
    </article>
  );
}
