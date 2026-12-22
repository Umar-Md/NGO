import Link from "next/link";
import { PublishedContent } from "../../components/PublishedContent";
export const metadata = { title: "Our partners" };
export default function Page() {
  return (
    <section className="wrap grid gap-6">
      <p className="eyebrow flex! items-center! gap-2.5! tracking-[0.15em]! [&::before]:[content:'']! [&::before]:w-5! [&::before]:h-0.5! [&::before]:shrink-0! [&::before]:[background:var(--orange)]!">
        Institutional collaboration
      </p>
      <h1>Our partners</h1>
      <p>
        Explore partnerships that have been approved for public listing. Links
        to government, legal-services or UN resources elsewhere on this website
        are information sources and do not establish a partnership.
      </p>
      <PublishedContent
        kind="partner"
        empty="No approved institutional partnerships have been published yet."
      />
      <Link
        className="btn w-fit rounded-[8px]! [background:var(--orange-dark)]! shadow-[0_6px_0_#1b285010]! gap-4! [&:hover:not(:disabled)]:[background:var(--navy-dark)]! [&:hover:not(:disabled)]:shadow-[0_10px_24px_#1b285026]!"
        href="/partner"
      >
        Propose a partnership
      </Link>
    </section>
  );
}
