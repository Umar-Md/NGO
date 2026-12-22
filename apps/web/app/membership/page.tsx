import { MembershipForm } from "../../components/MembershipForm";
import Link from "next/link";
export const metadata = { title: "Membership | PV-HRO" };
export default function Page() {
  return (
    <section className="wrap grid gap-6">
      <p className="eyebrow flex! items-center! gap-2.5! tracking-[0.15em]! [&::before]:[content:'']! [&::before]:w-5! [&::before]:h-0.5! [&::before]:shrink-0! [&::before]:[background:var(--orange)]!">
        Belong to something meaningful
      </p>
      <h1>
        A shared voice.
        <br />A stronger community.
      </h1>
      <MembershipForm />
      <p>
        Understand your card, payment confirmation and membership conduct:{" "}
        <Link className="underline" href="/membership/policy">
          Membership authentication &amp; policies
        </Link>
        .
      </p>
    </section>
  );
}
