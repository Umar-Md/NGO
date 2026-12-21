export const metadata = { title: "Terms of use" };
import Link from "next/link";
import { PublishedContent } from "../../components/PublishedContent";
export default function Page() {
  return (
    <article className="wrap grid gap-6 min-h-[45vh]">
      <h1>Terms of use</h1>
      <p>
        PV-HRO provides awareness, guidance and referrals. It does not exercise
        statutory enforcement powers, act as an emergency service or guarantee
        an outcome.
      </p>
      <h2>Using guidance and reporting forms</h2>
      <p>
        Submit accurate, relevant information and share only details needed for
        a response. Case-study reports and member alerts go privately to the
        administration team; submitting one does not publish it. Do not submit
        passwords, OTPs or unnecessary identity documents.
      </p>
      <h2>Membership and contributions</h2>
      <p>
        Membership and donations are separate from requests for free guidance.
        Membership activates after captured payment is confirmed. A membership
        card is an organisational document and does not confer government
        authority. Review{" "}
        <Link className="underline" href="/membership/policy">
          membership authentication information
        </Link>{" "}
        and any published policies before contributing.
      </p>
      <h2>Published content and external resources</h2>
      <p>
        Directory entries, announcements and resources are published by
        authorised administrators. External links are provided for information.
        Check the relevant authority's current guidance for your circumstances.
      </p>
      <h2>Approved organisational terms</h2>
      <PublishedContent
        kind="policy"
        tag="terms"
        empty="Additional approved organisational terms have not yet been published. Please contact PV-HRO with policy questions."
      />
    </article>
  );
}
