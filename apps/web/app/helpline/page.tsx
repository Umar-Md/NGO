import Link from "next/link";
import { serviceGroups } from "../../content/organization";
import { helplines, steps } from "../../content/site";
import { RequestForm } from "../../components/RequestForm";
export const metadata = { title: "Helpline & redressal guidance" };
export default function Page() {
  return (
    <article className="wrap grid gap-7">
      <p className="section-label inline-flex w-fit rounded-full border border-brand-line bg-brand-paper/80 px-3 py-1 text-xs leading-5 font-medium tracking-normal text-brand-muted">
        Listen. Guide. Refer.
      </p>
      <h1>Helpline &amp; redressal guidance</h1>
      <p>
        Request free guidance on human-rights and welfare concerns. Our team can
        review your request and explain appropriate complaint or referral
        channels. This form is not monitored as an emergency dispatch service.
      </p>
      <section className="panel grid gap-4 rounded-xl border-brand-line shadow-[0_6px_20px_#1b285004]">
        <h2>Need urgent help?</h2>
        <p>
          For immediate danger, call{" "}
          <a className="font-semibold underline" href="tel:112">
            112
          </a>
          . The following are external public helplines.
        </p>
        <ul className="grid gap-3 sm:grid-cols-3">
          {helplines.map(([label, phone]) => (
            <li key={phone}>
              <a className="font-semibold" href={`tel:${phone}`}>
                {label}: {phone}
              </a>
            </li>
          ))}
        </ul>
        <p className="text-xs">
          Official information:{" "}
          <a className="underline" href="https://112.gov.in/">
            ERSS
          </a>
          ,{" "}
          <a className="underline" href="https://wcd.gov.in/women/help">
            Women and Child Development
          </a>
          ,{" "}
          <a className="underline" href="https://nalsa.gov.in/faqs/">
            NALSA
          </a>
          ,{" "}
          <a className="underline" href="https://cybercrime.gov.in/">
            Cybercrime portal
          </a>
          ,{" "}
          <a
            className="underline"
            href="https://www.nisd.gov.in/elderline.html"
          >
            Elderline
          </a>
          . Availability varies by service and location.
        </p>
      </section>
      <div className="grid gap-4 md:grid-cols-2">
        {serviceGroups.map((group) => (
          <details
            key={group.title}
            className="panel rounded-xl border-brand-line shadow-[0_6px_20px_#1b285004]"
          >
            <summary>{group.title}</summary>
            <p className="my-3">{group.description}</p>
            <ul className="list-disc pl-5">
              {group.topics.map((topic) => (
                <li key={topic}>{topic}</li>
              ))}
            </ul>
          </details>
        ))}
      </div>
      <section className="grid gap-4">
        <h2>How a request is handled</h2>
        <ol className="grid gap-3 sm:grid-cols-4 lg:grid-cols-7">
          {steps.map((step, i) => (
            <li
              className="panel p-4 rounded-xl border-brand-line shadow-[0_6px_20px_#1b285004]"
              key={step}
            >
              <span className="section-label block text-sm leading-6 font-medium tracking-normal text-brand-muted">
                0{i + 1}
              </span>
              <p>{step}</p>
            </li>
          ))}
        </ol>
      </section>
      <RequestForm kind="help" />
      <p>
        Already a member?{" "}
        <Link className="underline" href="/member-alert">
          Open member red alert
        </Link>
        . For information about settlement channels, visit{" "}
        <Link className="underline" href="/resources/lok-adalat">
          Lok Adalat guidance
        </Link>
        .
      </p>
    </article>
  );
}
