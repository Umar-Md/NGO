import Link from "next/link";
import { PublishedContent } from "../../components/PublishedContent";
export const metadata = { title: "Find a public representative" };
export default function Page() {
  return (
    <section className="wrap grid gap-6">
      <p className="eyebrow flex! items-center! gap-2.5! tracking-[0.15em]! [&::before]:[content:'']! [&::before]:w-5! [&::before]:h-0.5! [&::before]:shrink-0! [&::before]:[background:var(--orange)]!">
        Find a member
      </p>
      <h1>Our public representatives</h1>
      <p>
        Search approved public profiles by name, role, member reference, country
        or state. Registering for membership does not automatically publish
        anyone's private profile or contact information.
      </p>
      <PublishedContent
        kind="representative"
        directory
        empty="No representative profiles have been published yet. Contact PV-HRO to check a person's claimed role before sharing sensitive information."
      />
      <p>
        Need to confirm a role?{" "}
        <Link href="/contact" className="underline">
          Contact PV-HRO
        </Link>
        . A membership card does not confer police powers or government
        authority.
      </p>
    </section>
  );
}
