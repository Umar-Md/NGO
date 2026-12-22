import { RequestForm } from "../../components/RequestForm";
import { address } from "../../content/site";
import { PublishedContent } from "../../components/PublishedContent";
import Link from "next/link";
export default function Page() {
  return (
    <section className="wrap grid gap-6">
      <h1>Contact us</h1>
      <p>
        In immediate danger? <a href="tel:112">Call 112</a>. Guidance is free.
        Never share OTPs or bank details.
      </p>
      <section className="panel grid gap-3 rounded-[12px]! border-[var(--line)]! shadow-[0_6px_20px_#1b285004]! [a&]:no-underline! [a&]:[transition:transform_0.25s,_border-color_0.25s,_box-shadow_0.25s]! [a&:hover]:[transform:translateY(-5px)]! [a&:hover]:border-[var(--orange)]! [a&:hover]:shadow-[0_16px_35px_#1b285012]!">
        <h2>Correspondence address</h2>
        <p>{address}</p>
        <p>Contact the organisation before arranging an in-person visit.</p>
      </section>
      <p>
        Contact details supplied in the blueprint: 85005 22238 / +91 99896
        63776. Verification pending.
      </p>
      <RequestForm kind="contact" />
      <h2>Published offices &amp; regional contacts</h2>
      <PublishedContent
        kind="office"
        directory
        empty="No additional office or regional contact details have been approved for public listing."
      />
      <p>
        For guidance and external public helplines, visit{" "}
        <Link className="underline" href="/helpline">
          Helpline &amp; redressal
        </Link>
        . To find a published representative, use the{" "}
        <Link className="underline" href="/members">
          public directory
        </Link>
        .
      </p>
    </section>
  );
}
