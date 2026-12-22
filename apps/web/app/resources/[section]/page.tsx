import { notFound } from "next/navigation";
import Link from "next/link";
import { PublishedContent } from "../../../components/PublishedContent";
import { resourceLinks } from "../../../content/organization";
const titles = {
  "legal-info": "Legal information",
  "lok-adalat": "Lok Adalat guidance",
  books: "Books & reading",
  downloads: "Downloads",
  "important-links": "Important links",
  "ngo-directory": "NGO directory",
} as const;
export function generateStaticParams() {
  return Object.keys(titles).map((section) => ({ section }));
}
export async function generateMetadata({
  params,
}: {
  params: Promise<{ section: string }>;
}) {
  const { section } = await params;
  return { title: titles[section as keyof typeof titles] || "Resources" };
}
export default async function Page({
  params,
}: {
  params: Promise<{ section: string }>;
}) {
  const { section } = await params;
  const title = titles[section as keyof typeof titles];
  if (!title) notFound();
  return (
    <article className="wrap grid gap-6">
      <p className="eyebrow flex! items-center! gap-2.5! tracking-[0.15em]! [&::before]:[content:'']! [&::before]:w-5! [&::before]:h-0.5! [&::before]:shrink-0! [&::before]:[background:var(--orange)]!">
        Rights awareness & useful resources
      </p>
      <h1>{title}</h1>
      {section === "legal-info" && (
        <>
          <p>
            PV-HRO provides awareness, guidance and referrals. Individual legal
            advice, representation and eligibility decisions belong to qualified
            professionals and the competent legal-services authorities.
          </p>
          <div className="grid gap-4 sm:grid-cols-2">
            {resourceLinks.slice(0, 5).map(([name, description, url]) => (
              <a
                key={url}
                href={url}
                target="_blank"
                rel="noreferrer"
                className="panel no-underline rounded-[12px]! border-[var(--line)]! shadow-[0_6px_20px_#1b285004]! [a&]:no-underline! [a&]:[transition:transform_0.25s,_border-color_0.25s,_box-shadow_0.25s]! [a&:hover]:[transform:translateY(-5px)]! [a&:hover]:border-[var(--orange)]! [a&:hover]:shadow-[0_16px_35px_#1b285012]!"
              >
                <h3>{name}</h3>
                <p>{description}</p>
              </a>
            ))}
          </div>
          <p>
            Free legal-services eligibility is not limited to a BPL certificate.
            Consult{" "}
            <a
              href="https://nalsa.gov.in/faqs/"
              className="underline"
              target="_blank"
              rel="noreferrer"
            >
              NALSA's eligibility and application guidance
            </a>{" "}
            for current criteria and assistance.
          </p>
          <Link
            className="btn w-fit rounded-[8px]! [background:var(--orange-dark)]! shadow-[0_6px_0_#1b285010]! gap-4! [&:hover:not(:disabled)]:[background:var(--navy-dark)]! [&:hover:not(:disabled)]:shadow-[0_10px_24px_#1b285026]!"
            href="/get-help"
          >
            Request guidance
          </Link>
        </>
      )}
      {section === "lok-adalat" && (
        <>
          <p>
            Lok Adalats are a settlement mechanism organised through
            legal-services institutions. They can consider eligible pending and
            pre-litigation disputes. The appropriate State or District Legal
            Services Authority can explain the referral process.
          </p>
          <section className="panel grid gap-3 rounded-[12px]! border-[var(--line)]! shadow-[0_6px_20px_#1b285004]! [a&]:no-underline! [a&]:[transition:transform_0.25s,_border-color_0.25s,_box-shadow_0.25s]! [a&:hover]:[transform:translateY(-5px)]! [a&:hover]:border-[var(--orange)]! [a&:hover]:shadow-[0_16px_35px_#1b285012]!">
            <h2>Check eligibility before applying</h2>
            <p>
              NALSA explains that divorce matters and non-compoundable offences
              are excluded from Lok Adalat jurisdiction. The authority can
              confirm whether a particular dispute can be referred.
            </p>
            <p>
              PV-HRO can offer awareness and referral guidance; it does not
              constitute a Lok Adalat, issue awards or exercise a court's
              powers.
            </p>
            <a
              className="font-semibold underline"
              href="https://nalsa.gov.in/lok-adalats/"
              target="_blank"
              rel="noreferrer"
            >
              Read NALSA's official Lok Adalat guidance
            </a>
          </section>
          <h2>Finding the right channel</h2>
          <ol className="list-decimal space-y-3 pl-5">
            <li>
              Use NALSA's directory to locate the relevant State or District
              Legal Services Authority.
            </li>
            <li>
              Ask that authority about eligibility, necessary documents and
              available dates.
            </li>
            <li>
              Follow instructions from the authority or court handling the
              matter.
            </li>
          </ol>
          <a
            className="underline"
            href="https://nalsa.gov.in/"
            target="_blank"
            rel="noreferrer"
          >
            Visit NALSA
          </a>
        </>
      )}
      {section === "books" && (
        <>
          <p>
            Start with publicly available, authoritative reading on human rights
            and sustainable development.
          </p>
          <a
            className="panel underline rounded-[12px]! border-[var(--line)]! shadow-[0_6px_20px_#1b285004]! [a&]:no-underline! [a&]:[transition:transform_0.25s,_border-color_0.25s,_box-shadow_0.25s]! [a&:hover]:[transform:translateY(-5px)]! [a&:hover]:border-[var(--orange)]! [a&:hover]:shadow-[0_16px_35px_#1b285012]!"
            href="https://www.un.org/en/about-us/universal-declaration-of-human-rights"
            target="_blank"
            rel="noreferrer"
          >
            United Nations: Universal Declaration of Human Rights
          </a>
          <a
            className="panel underline rounded-[12px]! border-[var(--line)]! shadow-[0_6px_20px_#1b285004]! [a&]:no-underline! [a&]:[transition:transform_0.25s,_border-color_0.25s,_box-shadow_0.25s]! [a&:hover]:[transform:translateY(-5px)]! [a&:hover]:border-[var(--orange)]! [a&:hover]:shadow-[0_16px_35px_#1b285012]!"
            href="https://sdgs.un.org/2030agenda"
            target="_blank"
            rel="noreferrer"
          >
            United Nations: Transforming our world — the 2030 Agenda
          </a>
          <PublishedContent
            kind="book"
            empty="Additional approved reading materials will appear here when published."
          />
        </>
      )}
      {section === "downloads" && (
        <>
          <p>
            Download practical PV-HRO information and anonymised reporting
            templates. These plain-text files can be opened, edited and printed
            without a special application.
          </p>
          <div className="grid gap-3 sm:grid-cols-2">
            {[
              ["Organisation information guide", "pv-hro-information.txt"],
              ["Case-study reporting template", "case-study-template.txt"],
              ["Membership checklist", "membership-checklist.txt"],
              ["Guidance request worksheet", "guidance-request-worksheet.txt"],
            ].map(([label, file]) => (
              <a
                key={file}
                className="panel underline rounded-[12px]! border-[var(--line)]! shadow-[0_6px_20px_#1b285004]! [a&]:no-underline! [a&]:[transition:transform_0.25s,_border-color_0.25s,_box-shadow_0.25s]! [a&:hover]:[transform:translateY(-5px)]! [a&:hover]:border-[var(--orange)]! [a&:hover]:shadow-[0_16px_35px_#1b285012]!"
                href={`/downloads/${file}`}
                download
              >
                {label} (.txt)
              </a>
            ))}
          </div>
          <h2>Published resources</h2>
          <PublishedContent
            kind="publication"
            empty="Additional approved publications and downloads have not yet been published."
          />
        </>
      )}
      {section === "important-links" && (
        <div className="grid gap-4 sm:grid-cols-2">
          {resourceLinks.map(([name, description, url]) => (
            <a
              className="panel no-underline rounded-[12px]! border-[var(--line)]! shadow-[0_6px_20px_#1b285004]! [a&]:no-underline! [a&]:[transition:transform_0.25s,_border-color_0.25s,_box-shadow_0.25s]! [a&:hover]:[transform:translateY(-5px)]! [a&:hover]:border-[var(--orange)]! [a&:hover]:shadow-[0_16px_35px_#1b285012]!"
              href={url}
              key={url}
              target="_blank"
              rel="noreferrer"
            >
              <h3>{name}</h3>
              <p>{description}</p>
              <span className="underline">Visit source</span>
            </a>
          ))}
        </div>
      )}
      {section === "ngo-directory" && (
        <>
          <p>
            Search the official NGO Darpan portal for organisational
            information. A listing should not be treated as evidence of a
            partnership with PV-HRO.
          </p>
          <a
            className="btn w-fit rounded-[8px]! [background:var(--orange-dark)]! shadow-[0_6px_0_#1b285010]! gap-4! [&:hover:not(:disabled)]:[background:var(--navy-dark)]! [&:hover:not(:disabled)]:shadow-[0_10px_24px_#1b285026]!"
            href="https://ngodarpan.gov.in/"
            target="_blank"
            rel="noreferrer"
          >
            Open NGO Darpan
          </a>
          <h2>Published directory references</h2>
          <PublishedContent
            kind="directory-link"
            empty="No additional NGO directory references have been published yet."
          />
        </>
      )}
      <Link href="/resources" className="underline">
        Back to all resources
      </Link>
    </article>
  );
}
