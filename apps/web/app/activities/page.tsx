import Link from "next/link";
import { outreachActivities } from "../../content/organization";
import { PublishedContent } from "../../components/PublishedContent";
export const metadata = { title: "Activities, campaigns & outreach" };
export default function Page() {
  return (
    <section className="wrap grid gap-7">
      <p className="eyebrow flex! items-center! gap-2.5! tracking-[0.15em]! [&::before]:[content:'']! [&::before]:w-5! [&::before]:h-0.5! [&::before]:shrink-0! [&::before]:[background:var(--orange)]!">
        Awareness in action
      </p>
      <h1>Activities &amp; campaigns</h1>
      <p>
        Our programme framework includes community outreach, information-sharing
        and accountable referrals. Confirmed activities and event details are
        published separately below.
      </p>
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {outreachActivities.map((activity, index) => (
          <article
            className="panel rounded-[12px]! border-[var(--line)]! shadow-[0_6px_20px_#1b285004]! [a&]:no-underline! [a&]:[transition:transform_0.25s,_border-color_0.25s,_box-shadow_0.25s]! [a&:hover]:[transform:translateY(-5px)]! [a&:hover]:border-[var(--orange)]! [a&:hover]:shadow-[0_16px_35px_#1b285012]!"
            key={activity}
          >
            <p className="eyebrow flex! items-center! gap-2.5! tracking-[0.15em]! [&::before]:[content:'']! [&::before]:w-5! [&::before]:h-0.5! [&::before]:shrink-0! [&::before]:[background:var(--orange)]!">
              Programme approach {index + 1}
            </p>
            <h3 className="mt-3">{activity}</h3>
          </article>
        ))}
      </div>
      <h2>Published events &amp; campaigns</h2>
      <PublishedContent
        kind="event"
        empty="There are no approved events or campaigns published at present."
      />
      <div className="flex flex-wrap gap-3">
        <Link
          className="btn rounded-[8px]! [background:var(--orange-dark)]! shadow-[0_6px_0_#1b285010]! gap-4! [&:hover:not(:disabled)]:[background:var(--navy-dark)]! [&:hover:not(:disabled)]:shadow-[0_10px_24px_#1b285026]!"
          href="/volunteer"
        >
          Volunteer with us
        </Link>
        <Link
          className="amount-choice rounded-[7px]! [&.selected]:[background:var(--navy)]! [&.selected]:border-[var(--navy)]!"
          href="/media"
        >
          Visit the media room
        </Link>
      </div>
    </section>
  );
}
