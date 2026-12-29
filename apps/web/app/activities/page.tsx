import Link from "next/link";
import { CardIcon } from "../../components/CardIcon";
import { outreachActivities } from "../../content/organization";
import { PublishedContent } from "../../components/PublishedContent";
export const metadata = { title: "Activities, campaigns & outreach" };
export default function Page() {
  return (
    <section className="wrap grid gap-7">
      <p className="section-label inline-flex w-fit rounded-full border border-brand-line bg-brand-paper/80 px-3 py-1 text-xs leading-5 font-medium tracking-normal text-brand-muted">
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
            className="panel rounded-xl border-brand-line shadow-[0_6px_20px_#1b285004]"
            key={activity}
          >
            <p className="section-label block text-sm leading-6 font-medium tracking-normal text-brand-muted">
              Programme approach {index + 1}
            </p>
            <div className="mt-3">
              <CardIcon label={activity} />
            </div>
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
          className="btn rounded-lg bg-brand-action shadow-[0_6px_0_#1b285010] gap-4 hover:not-disabled:bg-brand-ink hover:not-disabled:shadow-[0_10px_24px_#1b285026]"
          href="/volunteer"
        >
          Volunteer with us
        </Link>
        <Link
          className="amount-choice rounded-[7px] [&.selected]:bg-brand-navy [&.selected]:border-brand-navy"
          href="/media"
        >
          Visit the media room
        </Link>
      </div>
    </section>
  );
}
