import { mission, vision } from "../../content/site";
import Link from "next/link";
import { CardIcon } from "../../components/CardIcon";
import {
  foundation,
  foundingMission,
  fieldsOfWork,
  servicePhilosophy,
  serviceGroups,
  aboutLinks,
} from "../../content/organization";
import { SectionLinks } from "../../components/SectionLinks";
import { ProgramCards } from "../../components/ProgramCards";
import { SectionHeading } from "../../components/SectionHeading";
export const metadata = { title: "About PV-HRO" };
export default function Page() {
  return (
    <article className="wrap grid gap-10">
      <header className="grid gap-5">
        <p className="section-label inline-flex w-fit rounded-full border border-brand-line bg-brand-paper/80 px-3 py-1 text-xs leading-5 font-medium tracking-normal text-brand-muted">
          About the organisation
        </p>
        <h1>
          People's Voice.
          <br />
          Human rights for all.
        </h1>
        <p className="max-w-3xl text-lg">{foundation}</p>
        <div className="flex flex-wrap gap-3">
          <Link
            className="btn rounded-lg bg-brand-action shadow-[0_6px_0_#1b285010] gap-4 hover:not-disabled:bg-brand-ink hover:not-disabled:shadow-[0_10px_24px_#1b285026]"
            href="/helpline"
          >
            Get guidance
          </Link>
          <Link
            className="amount-choice rounded-[7px] [&.selected]:bg-brand-navy [&.selected]:border-brand-navy"
            href="/register"
          >
            Become a member
          </Link>
          <Link
            className="amount-choice rounded-[7px] [&.selected]:bg-brand-navy [&.selected]:border-brand-navy"
            href="/donate"
          >
            Support community welfare
          </Link>
        </div>
      </header>
      <nav
        aria-label="About this organisation"
        className="flex flex-wrap gap-3"
      >
        {[
          ["Mission & vision", "purpose"],
          ["Service philosophy", "philosophy"],
          ["Fields of work", "fields"],
          ["Case categories", "case-categories"],
          ["Ten objectives", "objectives"],
        ].map(([label, id]) => (
          <a
            className="amount-choice rounded-[7px] [&.selected]:bg-brand-navy [&.selected]:border-brand-navy"
            key={id}
            href={`#${id}`}
          >
            {label}
          </a>
        ))}
      </nav>
      <section id="purpose" className="grid scroll-mt-32 gap-5 md:grid-cols-2">
        <div className="panel grid gap-4 rounded-xl border-brand-line shadow-[0_6px_20px_#1b285004]">
          <p className="section-label block text-sm leading-6 font-medium tracking-normal text-brand-muted">
            Mission
          </p>
          <CardIcon label="Mission" />
          <h2>A society without fear.</h2>
          <p>{mission}</p>
          <p>{foundingMission}</p>
        </div>
        <div className="panel grid content-start gap-4 bg-brand-light rounded-xl border-brand-line shadow-[0_6px_20px_#1b285004]">
          <p className="section-label block text-sm leading-6 font-medium tracking-normal text-brand-muted">
            Vision
          </p>
          <CardIcon label="Vision" />
          <h2>Equality. Dignity. Justice.</h2>
          <p>{vision}</p>
          <h3>Our core values</h3>
          <p>
            Human dignity, non-discrimination, constitutional values,
            truthfulness, non-violence, transparency, confidentiality and
            informed consent.
          </p>
        </div>
      </section>
      <section id="philosophy" className="grid scroll-mt-32 gap-5">
        <SectionHeading index="01" label="Service philosophy">
          People first. Responsible action.
        </SectionHeading>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {servicePhilosophy.map(([title, text]) => (
            <article
              className="panel rounded-xl border-brand-line shadow-[0_6px_20px_#1b285004]"
              key={title}
            >
              <div className="mb-4">
                <CardIcon label={title} />
              </div>
              <h3>{title}</h3>
              <p className="mt-3">{text}</p>
            </article>
          ))}
        </div>
      </section>
      <section id="fields" className="grid scroll-mt-32 gap-5">
        <SectionHeading index="02" label="Fields of PV-HRO">
          A connected approach to development.
        </SectionHeading>
        <p>
          Our framework brings human rights awareness together with proposed
          social-development and welfare programmes.
        </p>
        <ul className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {fieldsOfWork.map((field, index) => (
            <li
              className="panel p-5 rounded-xl border-brand-line shadow-[0_6px_20px_#1b285004]"
              key={field}
            >
              <span className="mr-3 inline-flex align-middle">
                <CardIcon label={field} small />
              </span>
              {field}
            </li>
          ))}
        </ul>
        <Link className="font-semibold underline" href="/sdgs">
          Explore the 17 Sustainable Development Goals
        </Link>
      </section>
      <section id="case-categories" className="grid scroll-mt-32 gap-5">
        <SectionHeading index="03" label="Helpline & redressal">
          Issues we can help you navigate.
        </SectionHeading>
        <p>
          Requests are reviewed for guidance or referral. PV-HRO does not
          investigate crimes, exercise police powers, provide medical treatment
          or guarantee a legal outcome.
        </p>
        <div className="grid gap-4 md:grid-cols-2">
          {serviceGroups.map((group) => (
            <details
              className="panel rounded-xl border-brand-line shadow-[0_6px_20px_#1b285004]"
              key={group.title}
            >
              <summary>{group.title}</summary>
              <p className="my-3">{group.description}</p>
              <ul className="grid gap-2">
                {group.topics.map((topic) => (
                  <li
                    key={topic}
                    className="border-t border-brand-navy/10 pt-2"
                  >
                    {topic}
                  </li>
                ))}
              </ul>
            </details>
          ))}
        </div>
        <div className="flex flex-wrap gap-3">
          <Link
            className="btn rounded-lg bg-brand-action shadow-[0_6px_0_#1b285010] gap-4 hover:not-disabled:bg-brand-ink hover:not-disabled:shadow-[0_10px_24px_#1b285026]"
            href="/contact#guidance"
          >
            Submit a guidance request
          </Link>
          <Link
            className="amount-choice rounded-[7px] [&.selected]:bg-brand-navy [&.selected]:border-brand-navy"
            href="/case-study"
          >
            Report an anonymised case study
          </Link>
        </div>
      </section>
      <section id="objectives" className="grid scroll-mt-32 gap-5">
        <SectionHeading index="04" label="Ten major objectives">
          From awareness to accountability.
        </SectionHeading>
        <ProgramCards />
      </section>
      <section className="grid gap-5">
        <SectionHeading index="05" label="Explore PV-HRO">
          How we work, and how to take part.
        </SectionHeading>
        <SectionLinks links={aboutLinks} />
      </section>
    </article>
  );
}
