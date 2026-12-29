import { RequestForm } from "../../components/RequestForm";
import { PublishedContent } from "../../components/PublishedContent";
import { address, helplines } from "../../content/site";
import { ArrowUpRight, MapPin, Phone } from "lucide-react";
import Link from "next/link";

export const metadata = { title: "Contact & support" };

const questions = [
  [
    "Is guidance free?",
    "Yes. PV-HRO guidance is free. Do not pay anyone to settle a complaint or request guidance.",
  ],
  [
    "What information should I include?",
    "Describe what happened, where it happened and the support you need. Share only what is necessary. Never include passwords, OTPs or bank details.",
  ],
  [
    "Does a request guarantee a legal outcome?",
    "No. PV-HRO is an independent NGO providing awareness, guidance and referrals. We are not a government authority or law firm and do not provide legal representation or guarantee results.",
  ],
  [
    "When will I hear back?",
    "Response times depend on the issue and staff availability. If someone is in immediate danger, contact emergency services directly.",
  ],
];

export default function ContactPage() {
  return (
    <section className="wrap grid gap-7 sm:gap-9">
      <header className="grid gap-4 sm:grid-cols-[1fr_auto] sm:items-end">
        <div>
          <h1 className="m-0">Contact &amp; support</h1>
          <p className="mt-3 max-w-xl text-sm leading-7 text-brand-muted">
            Request free guidance or send us a general enquiry. No account
            needed.
          </p>
        </div>
        <a
          href="#guidance"
          className="inline-flex w-fit items-center gap-2 text-sm font-semibold text-brand-action no-underline"
        >
          Send a message <ArrowUpRight size={16} aria-hidden="true" />
        </a>
      </header>
      <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-brand-orange/15 bg-brand-orange/5 px-5 py-3 text-sm">
        <p className="text-brand-muted">
          <span className="font-semibold text-brand-ink">
            In immediate danger?
          </span>{" "}
          Contact emergency services directly.
        </p>
        <a
          href="tel:112"
          className="inline-flex min-h-10 items-center gap-2 font-semibold text-brand-action underline underline-offset-4"
        >
          <Phone size={16} aria-hidden="true" />
          Call 112
        </a>
      </div>

      <aside
        aria-label="Contact information"
        className="grid gap-4 rounded-xl bg-brand-ink p-5 text-white md:grid-cols-[1fr_1fr_auto] md:items-center"
      >
        <div className="flex items-start gap-3">
          <MapPin
            size={20}
            aria-hidden="true"
            className="mt-1 shrink-0 text-[#ffb99d]"
          />
          <div>
            <h2 className="text-sm font-semibold text-white">Find us</h2>
            <address className="mt-1 text-xs leading-6 text-white/80 not-italic">
              {address}
            </address>
          </div>
        </div>
        <div>
          <p className="text-xs text-white/65">
            Telephone contacts ? awaiting confirmation
          </p>
          <p className="mt-1 text-sm">85005 22238 / +91 99896 63776</p>
          <p className="mt-1 text-xs leading-5 text-white/65">
            Contact us before arranging an in-person visit.
          </p>
        </div>
        <Link
          href="/members"
          className="inline-flex min-h-11 items-center gap-3 text-sm font-medium text-white no-underline"
        >
          Find a representative <ArrowUpRight size={16} aria-hidden="true" />
        </Link>
      </aside>
      <section
        id="guidance"
        aria-labelledby="guidance-heading"
        className="grid min-w-0 scroll-mt-28 gap-5"
      >
        <div>
          <h2 id="guidance-heading" className="m-0 text-xl">
            How can we help?
          </h2>
          <p className="mt-2 text-sm leading-6 text-brand-muted">
            Tell us what you need and how we can safely reach you.
          </p>
        </div>
        <RequestForm kind="help" allowContactType />
      </section>

      <section
        aria-labelledby="support-questions"
        className="grid gap-5 border-t border-brand-line pt-7 md:grid-cols-[0.8fr_1.2fr] md:gap-8"
      >
        <div>
          <h2 id="support-questions" className="text-xl">
            Before you send.
          </h2>
          <p className="mt-4 max-w-xs text-sm leading-7 text-brand-muted">
            What to expect when you contact us.
          </p>
        </div>
        <div>
          {questions.map(([question, answer]) => (
            <details
              key={question}
              className="group border-b border-brand-line py-4 first:pt-0"
            >
              <summary className="cursor-pointer text-sm leading-7 font-semibold text-brand-ink">
                {question}
              </summary>
              <p className="mt-2 text-sm leading-6 text-brand-muted">
                {answer}
              </p>
            </details>
          ))}
          <details
            id="public-helplines"
            className="border-b border-brand-line py-4"
          >
            <summary className="cursor-pointer text-sm leading-7 font-semibold text-brand-ink">
              Emergency & public helplines
            </summary>
            <ul className="mt-4 grid gap-3 sm:grid-cols-2">
              {helplines.map(([label, number]) => (
                <li key={number}>
                  <a
                    className="text-sm text-brand-action underline underline-offset-4"
                    href={`tel:${number}`}
                  >
                    {label}: {number}
                  </a>
                </li>
              ))}
            </ul>
            <p className="mt-4 text-xs leading-6 text-brand-muted">
              Confirm helpline availability before relying on a number. For more
              guidance, see our{" "}
              <Link href="/helpline" className="underline underline-offset-4">
                helpline & redressal information
              </Link>
              .
            </p>
          </details>
        </div>
      </section>

      <details className="rounded-xl border border-brand-line bg-brand-paper p-5">
        <summary className="cursor-pointer text-sm font-semibold text-brand-ink">
          Offices & regional contacts
        </summary>
        <div className="mt-5">
          <PublishedContent
            kind="office"
            directory
            empty="Additional office and regional contact details will appear here once approved for public listing."
          />
        </div>
      </details>
    </section>
  );
}
