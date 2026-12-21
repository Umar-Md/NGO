import { mission, vision } from "../../content/site";
import Link from "next/link";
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
export const metadata = { title: "About PV-HRO" };
export default function Page() {
  return (
    <article className="wrap grid gap-10">
      <header className="grid gap-5">
        <p className="eyebrow">Our NGO. Our purpose.</p>
        <h1>
          People's Voice.
          <br />
          Human rights for all.
        </h1>
        <p className="max-w-3xl text-lg">{foundation}</p>
        <div className="flex flex-wrap gap-3">
          <Link className="btn" href="/helpline">
            Get guidance
          </Link>
          <Link className="amount-choice" href="/membership">
            Become a member
          </Link>
          <Link className="amount-choice" href="/donate">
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
          <a className="amount-choice" key={id} href={`#${id}`}>
            {label}
          </a>
        ))}
      </nav>
      <section id="purpose" className="grid scroll-mt-32 gap-5 md:grid-cols-2">
        <div className="panel grid gap-4">
          <p className="eyebrow">Mission</p>
          <h2>A society without fear.</h2>
          <p>{mission}</p>
          <p>{foundingMission}</p>
        </div>
        <div className="panel grid content-start gap-4 bg-[#E8EFE2]">
          <p className="eyebrow">Vision</p>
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
        <div>
          <p className="eyebrow">Service philosophy</p>
          <h2 className="mt-2">People first. Responsible action.</h2>
        </div>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {servicePhilosophy.map(([title, text]) => (
            <article className="panel" key={title}>
              <h3>{title}</h3>
              <p className="mt-3">{text}</p>
            </article>
          ))}
        </div>
      </section>
      <section id="fields" className="grid scroll-mt-32 gap-5">
        <div>
          <p className="eyebrow">Fields of PV-HRO</p>
          <h2 className="mt-2">A connected approach to development.</h2>
        </div>
        <p>
          Our framework brings human rights awareness together with proposed
          social-development and welfare programmes.
        </p>
        <ul className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {fieldsOfWork.map((field, index) => (
            <li className="panel !p-5" key={field}>
              <span className="eyebrow mr-3">
                {String(index + 1).padStart(2, "0")}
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
        <div>
          <p className="eyebrow">Helpline & redressal</p>
          <h2 className="mt-2">Issues we can help you navigate.</h2>
        </div>
        <p>
          Requests are reviewed for guidance or referral. PV-HRO does not
          investigate crimes, exercise police powers, provide medical treatment
          or guarantee a legal outcome.
        </p>
        <div className="grid gap-4 md:grid-cols-2">
          {serviceGroups.map((group) => (
            <details className="panel" key={group.title}>
              <summary>{group.title}</summary>
              <p className="my-3">{group.description}</p>
              <ul className="grid gap-2">
                {group.topics.map((topic) => (
                  <li key={topic} className="border-t border-[#14562B]/10 pt-2">
                    {topic}
                  </li>
                ))}
              </ul>
            </details>
          ))}
        </div>
        <div className="flex flex-wrap gap-3">
          <Link className="btn" href="/get-help">
            Submit a guidance request
          </Link>
          <Link className="amount-choice" href="/case-study">
            Report an anonymised case study
          </Link>
        </div>
      </section>
      <section id="objectives" className="grid scroll-mt-32 gap-5">
        <p className="eyebrow">Ten major objectives</p>
        <h2>From awareness to accountability.</h2>
        <ProgramCards />
      </section>
      <section className="grid gap-5">
        <p className="eyebrow">Explore PV-HRO</p>
        <h2>How we work, and how to take part.</h2>
        <SectionLinks links={aboutLinks} />
      </section>
    </article>
  );
}
