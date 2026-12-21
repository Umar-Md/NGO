export const metadata = { title: "Privacy notice" };
import Link from "next/link";
import { PublishedContent } from "../../components/PublishedContent";
export default function Page() {
  return (
    <article className="wrap grid gap-6 min-h-[45vh]">
      <h1>Privacy notice</h1>
      <p>
        This page explains the information used by the website's current forms
        and account features. Contact PV-HRO for the organisation's full
        approved privacy and retention policies.
      </p>
      <h2>Information collected</h2>
      <p>
        Guidance and case-study forms request contact information, location, a
        description of the concern and a safe-contact preference. Member
        registration also requests email, occupation and a password. Donation
        forms request a name, mobile number, email, occupation, amount and an
        optional message.
      </p>
      <h2>How information is used</h2>
      <p>
        Information is used to respond to requests, manage membership, process
        contributions and issue documents or receipts. Razorpay processes
        checkout payments. Do not include payment-card details, passwords, OTPs
        or unnecessary identity numbers in request forms.
      </p>
      <h2>Private reports and public information</h2>
      <p>
        Guidance requests, member alerts and submitted case studies are
        available to authorised administrators. Registering an account does not
        publish a person's profile. Public directory profiles and identifiable
        gallery images require a separate publication-permission confirmation in
        the admin publishing process.
      </p>
      <h2>Sessions and receipt access</h2>
      <p>
        Account sessions use HTTP-only cookies. A guest donor's current receipt
        access token is stored in the browser tab's session storage so they can
        retrieve a payment receipt.
      </p>
      <h2>Questions, correction and deletion requests</h2>
      <p>
        <Link className="underline" href="/contact">
          Contact the organisation
        </Link>{" "}
        to ask about your information, correction, deletion or retention. The
        website does not currently provide automated data deletion.
      </p>
      <PublishedContent
        kind="policy"
        tag="privacy"
        empty="The full approved privacy and retention policy has not yet been published."
      />
    </article>
  );
}
