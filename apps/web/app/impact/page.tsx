export const metadata = { title: "Impact and accountability" };
import { PublishedContent } from "../../components/PublishedContent";
import Link from "next/link";
export default function Page() {
  return (
    <article className="wrap grid gap-6 min-h-[45vh]">
      <h1>Impact and accountability</h1>
      <p>
        Our programme framework calls for documented activities, feedback,
        financial records and periodic reporting. Proposed objectives are
        described under{" "}
        <Link className="underline" href="/programs">
          Our programmes
        </Link>
        ; verified results belong in approved reports below.
      </p>
      <PublishedContent
        kind="publication"
        tag="impact"
        empty="No verified impact or performance reports have been published yet."
      />
    </article>
  );
}
