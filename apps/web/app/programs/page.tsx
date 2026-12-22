import { ProgramCards } from "../../components/ProgramCards";
import Link from "next/link";
export default function Page() {
  return (
    <section className="wrap grid gap-6">
      <h1>Our programmes</h1>
      <p>Proposed programme areas and implementation objectives.</p>
      <ProgramCards />
      <div className="flex flex-wrap gap-3">
        <Link
          className="amount-choice rounded-[7px]! [&.selected]:[background:var(--navy)]! [&.selected]:border-[var(--navy)]!"
          href="/sdgs"
        >
          SDG development framework
        </Link>
        <Link
          className="amount-choice rounded-[7px]! [&.selected]:[background:var(--navy)]! [&.selected]:border-[var(--navy)]!"
          href="/activities"
        >
          Activities &amp; campaigns
        </Link>
        <Link
          className="amount-choice rounded-[7px]! [&.selected]:[background:var(--navy)]! [&.selected]:border-[var(--navy)]!"
          href="/case-study"
        >
          Submit a case study
        </Link>
      </div>
    </section>
  );
}
