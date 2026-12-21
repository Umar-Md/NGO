import Link from "next/link";
import { PublishedContent } from "../../components/PublishedContent";
export const metadata = { title: "Our partners" };
export default function Page() {
  return (
    <section className="wrap grid gap-6">
      <p className="eyebrow">Institutional collaboration</p>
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
      <Link className="btn w-fit" href="/partner">
        Propose a partnership
      </Link>
    </section>
  );
}
