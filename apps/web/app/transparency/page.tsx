export const metadata = { title: "Transparency" };
import { PublishedContent } from "../../components/PublishedContent";
import Link from "next/link";
export default function Page() {
  return (
    <article className="wrap grid gap-6 min-h-[45vh]">
      <h1>Transparency</h1>
      <p>
        Find approved registration documents, financial reports and
        organisational disclosures. Check supporting documents before relying on
        a registration, tax-benefit or affiliation claim.
      </p>
      <PublishedContent
        kind="publication"
        tag="transparency"
        empty="Approved registration documents, audited accounts and tax-related disclosures have not yet been published."
      />
      <p>
        Contribution receipts acknowledge captured payments and do not claim a
        tax exemption. Questions about organisational records can be sent
        through{" "}
        <Link className="underline" href="/contact">
          Contact us
        </Link>
        .
      </p>
    </article>
  );
}
