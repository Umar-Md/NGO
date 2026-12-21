import Link from "next/link";
import { outreachActivities } from "../../content/organization";
import { PublishedContent } from "../../components/PublishedContent";
export const metadata = { title: "Activities, campaigns & outreach" };
export default function Page() {
  return (
    <section className="wrap grid gap-7">
      <p className="eyebrow">Awareness in action</p>
      <h1>Activities &amp; campaigns</h1>
      <p>
        Our programme framework includes community outreach, information-sharing
        and accountable referrals. Confirmed activities and event details are
        published separately below.
      </p>
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {outreachActivities.map((activity, index) => (
          <article className="panel" key={activity}>
            <p className="eyebrow">Programme approach {index + 1}</p>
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
        <Link className="btn" href="/volunteer">
          Volunteer with us
        </Link>
        <Link className="amount-choice" href="/media">
          Visit the media room
        </Link>
      </div>
    </section>
  );
}
