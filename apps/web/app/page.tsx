import Link from "next/link";
import { CardIcon } from "../components/CardIcon";
import { DonationForm } from "../components/DonationForm";
import { ProgramCards } from "../components/ProgramCards";
import { HeroSlider } from "../components/HeroSlider";
import { SectionLinks } from "../components/SectionLinks";
import { helplines, mission, steps, vision } from "../content/site";

const actions = [
  ["Get free help", "/contact#guidance", "Confidential guidance and referrals"],
  ["Know your rights", "/resources", "Clear, practical legal awareness"],
  ["Volunteer", "/volunteer", "Put your time and skills to work"],
  ["Partner with us", "/partner", "Build stronger community support"],
];

const focusAreas = [
  ["Awareness", "Make rights and protections easier to understand."],
  ["Access to justice", "Help people navigate lawful support channels."],
  ["Protection", "Connect vulnerable people with appropriate support."],
  ["Community welfare", "Support learning, health, and social inclusion."],
  ["Accountability", "Promote responsible, transparent civic action."],
];

const organisationLinks: readonly (readonly [string, string])[] = [
  ["About our organisation", "/about"],
  ["Helpline & redressal", "/helpline"],
  ["Member red alert", "/member-alert"],
  ["Find a representative", "/members"],
  ["SDG focus", "/sdgs"],
  ["Leadership & governance", "/team"],
  ["Activities & campaigns", "/activities"],
  ["Media room", "/media"],
  ["Report a case study", "/case-study"],
];

const eyebrow =
  "text-[10px] font-bold uppercase tracking-[0.18em] text-[#DE511C]";

const heading =
  "font-serif text-3xl leading-tight tracking-tight text-[#1B2850] sm:text-4xl";

export default function Home() {
  return (
    <main className="overflow-hidden bg-[#F5F3ED] text-[#20283F]">
      {/* HERO */}
      <HeroSlider />

      {/* VALUES */}
      <section aria-label="Our values" className="bg-[#DE511C] text-white">
        <div className="mx-auto flex max-w-[1440px] items-center justify-between gap-3 overflow-x-auto px-5 py-2.5 md:px-12">
          {[
            "Every voice matters.",
            "Every right counts.",
            "Dignity for all.",
          ].map((value, index) => (
            <div
              key={value}
              className="flex shrink-0 items-center gap-3 md:gap-6"
            >
              <span className="whitespace-nowrap font-serif text-sm italic sm:text-base">
                {value}
              </span>
              {index !== 2 && <span className="text-white/60">✳</span>}
            </div>
          ))}
        </div>
      </section>

      {/* HELPLINES */}
      <section
        aria-labelledby="home-helplines"
        className="mx-auto max-w-[1440px] px-5 py-9 md:px-12 md:py-12"
      >
        <div className="grid gap-6 lg:grid-cols-[0.8fr_1.2fr] lg:items-center lg:gap-10">
          <div>
            <span className={eyebrow}>Immediate support</span>
            <h2
              id="home-helplines"
              className="mt-2 max-w-md font-serif text-4xl leading-tight text-[#1B2850] sm:text-5xl"
            >
              Need urgent <span className="italic text-[#DE511C]">help?</span>
            </h2>
            <div className="mt-3 h-[2px] w-10 bg-[#DE511C]" />
            <p className="mt-3 max-w-md text-sm leading-6 text-[#747987]">
              If someone is in immediate danger, contact emergency services
              directly. PV-HRO is an independent NGO, not an emergency service.
            </p>
          </div>

          <div className="rounded-lg bg-[#1B2850] px-5 py-3 text-white sm:px-6">
            <div className="grid sm:grid-cols-2">
              {helplines.map(([label, number], index) => (
                <div
                  key={number}
                  className={`border-white/15 py-3 ${
                    index % 2 === 0 ? "sm:border-r sm:pr-5" : "sm:pl-5"
                  } ${
                    index < helplines.length - 2
                      ? "border-b"
                      : "border-b sm:border-b-0"
                  }`}
                >
                  <CardIcon label={label} inverse small />
                  <p className="mt-1 text-xs text-white/60">{label}</p>
                  <a
                    href={`tel:${number}`}
                    className="mt-1 inline-flex items-center gap-2 text-lg font-semibold text-white transition-colors hover:text-[#FFB99D]"
                  >
                    {number}
                    <span className="text-sm text-[#FFB99D]">↗</span>
                  </a>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* QUICK ACTIONS */}
      <section className="bg-[#E9E6DE]">
        <div className="mx-auto max-w-[1440px] px-5 py-9 md:px-12 md:py-12">
          <div className="mb-5 flex flex-col justify-between gap-2 sm:flex-row sm:items-end">
            <div>
              <span className={eyebrow}>Take action</span>
              <h2 className={`${heading} mt-2`}>
                Where would you <span className="italic">like to begin?</span>
              </h2>
            </div>
            <p className="max-w-xs text-xs leading-5 text-[#747987]">
              Find the support, information or opportunity you are looking for.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-2 sm:grid-cols-2 lg:grid-cols-4">
            {actions.map(([label, href, description], index) => (
              <Link
                key={href}
                href={href}
                className="group flex min-h-[115px] items-start justify-between gap-3 rounded-lg border border-[#D7D3CA] bg-[#F5F3ED] p-4 no-underline transition-all duration-200 hover:-translate-y-0.5 hover:border-[#DE511C] hover:bg-white"
              >
                <div>
                  <CardIcon label={label} />
                  <h3 className="mt-2 font-serif text-lg text-[#1B2850]">
                    {label}
                  </h3>
                  <p className="mt-1 text-xs leading-5 text-[#747987]">
                    {description}
                  </p>
                </div>
                <span className="mt-1 flex h-7 w-7 shrink-0 items-center justify-center rounded-full border border-[#D7D3CA] text-sm text-[#1B2850] transition-all group-hover:border-[#DE511C] group-hover:bg-[#DE511C] group-hover:text-white">
                  ↗
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* MISSION AND VISION */}
      <section className="bg-[#1B2850] text-white">
        <div className="mx-auto grid max-w-[1440px] md:grid-cols-[1.2fr_0.8fr]">
          <div className="px-5 py-9 md:px-12 md:py-12">
            <span className="text-[10px] font-bold uppercase tracking-[0.18em] text-[#FFB99D]">
              Our purpose
            </span>
            <h2 className="mt-2 max-w-xl font-serif text-4xl leading-tight sm:text-5xl">
              Dignity is where{" "}
              <span className="italic text-[#FFB99D]">justice begins.</span>
            </h2>
            <p className="mt-4 max-w-xl text-sm leading-6 text-white/70">
              {mission}
            </p>
            <Link
              href="/about"
              className="mt-5 inline-flex items-center gap-5 border-b border-[#FFB99D] pb-2 text-sm font-semibold text-white no-underline hover:text-[#FFB99D]"
            >
              Discover PV-HRO <span>↗</span>
            </Link>
          </div>

          <div className="flex flex-col justify-center border-t border-white/15 bg-[#121D3B]/60 px-5 py-8 md:border-l md:border-t-0 md:px-8 md:py-10">
            <span className="text-[10px] font-bold uppercase tracking-[0.18em] text-[#FFB99D]">
              Our vision
            </span>
            <p className="mt-3 font-serif text-2xl leading-relaxed sm:text-3xl">
              {vision}
            </p>
            <div className="mt-5 flex items-center gap-3">
              <span className="h-[2px] w-8 bg-[#DE511C]" />
              <span className="text-[10px] uppercase tracking-wider text-white/50">
                Awareness. Dignity. Empowerment.
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* FOCUS AREAS */}
      <section className="mx-auto max-w-[1440px] px-5 py-9 md:px-12 md:py-12">
        <div className="grid gap-6 md:grid-cols-[0.85fr_1.15fr] md:gap-10">
          <div>
            <span className={eyebrow}>Our focus</span>
            <h2 className="mt-2 max-w-md font-serif text-4xl leading-tight text-[#1B2850] sm:text-5xl">
              Practical support,
              <span className="block italic">rooted in</span>
              human rights.
            </h2>
          </div>

          <div className="border-t border-[#DCD8CF]">
            {focusAreas.map(([title, description], index) => (
              <article
                key={title}
                className="grid grid-cols-[32px_1fr] gap-3 border-b border-[#DCD8CF] py-3"
              >
                <CardIcon label={title} small />
                <div>
                  <h3 className="font-serif text-lg text-[#1B2850]">{title}</h3>
                  <p className="mt-1 text-xs leading-5 text-[#747987]">
                    {description}
                  </p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* OBJECTIVES */}
      <section className="bg-white">
        <div className="mx-auto max-w-[1440px] px-5 py-9 md:px-12 md:py-12">
          <div className="mb-5 flex flex-col justify-between gap-3 sm:flex-row sm:items-end">
            <div>
              <span className={eyebrow}>Our work</span>
              <h2 className={`${heading} mt-2`}>
                Ten objectives.
                <span className="block italic">One shared purpose.</span>
              </h2>
            </div>
            <Link
              href="/programs"
              className="inline-flex items-center gap-4 border-b border-[#DE511C] pb-2 text-sm font-semibold text-[#1B2850] no-underline hover:text-[#DE511C]"
            >
              Explore all objectives <span>↗</span>
            </Link>
          </div>
          <ProgramCards limit={6} />
        </div>
      </section>

      {/* ORGANISATION */}
      <section
        id="organisation-guide"
        aria-labelledby="organisation-guide-heading"
        className="bg-[#E9E6DE]"
      >
        <div className="mx-auto max-w-[1440px] px-5 py-9 md:px-12 md:py-12">
          <div className="grid gap-6 md:grid-cols-[0.8fr_1.2fr] md:gap-10">
            <div>
              <span className={eyebrow}>Explore People's Voice</span>
              <h2
                id="organisation-guide-heading"
                className="mt-2 font-serif text-4xl leading-tight text-[#1B2850] sm:text-5xl"
              >
                Understand our work.
                <span className="block italic">Find your next step.</span>
              </h2>
              <p className="mt-3 max-w-md text-sm leading-6 text-[#747987]">
                Explore our mission, guidance services, membership, development
                framework and published organisational information.
              </p>
            </div>
            <div className="flex min-w-0 items-center">
              <SectionLinks links={organisationLinks} />
            </div>
          </div>
        </div>
      </section>

      {/* DONATION */}
      <section
        id="donate"
        aria-labelledby="donate-heading"
        className="scroll-mt-24 bg-[#F5F3ED] py-8 md:scroll-mt-28 md:py-10"
      >
        <div className="mx-auto grid max-w-[1440px] gap-6 px-5 md:gap-8 md:px-12">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <span className={eyebrow}>Be part of the change</span>
              <h2
                id="donate-heading"
                className="mt-2 font-serif text-3xl leading-tight text-[#1B2850] sm:text-4xl"
              >
                Give hope{" "}
                <span className="italic text-[#DE511C]">a voice.</span>
              </h2>
            </div>
            <p className="max-w-sm text-xs leading-5 text-[#747987]">
              Support our work, or{" "}
              <Link
                href="/register"
                className="font-semibold text-[#DE511C] underline underline-offset-4"
              >
                become a member
              </Link>{" "}
              and serve your community.
            </p>
          </div>

          <DonationForm landscape />
        </div>
      </section>

      {/* PROCESS */}
      <section className="bg-[#121D3B] text-white">
        <div className="mx-auto max-w-[1440px] px-5 py-9 md:px-12 md:py-12">
          <div className="mb-6 max-w-xl">
            <span className="text-[10px] font-bold uppercase tracking-[0.18em] text-[#FFB99D]">
              A clear, careful process
            </span>
            <h2 className="mt-2 font-serif text-4xl sm:text-5xl">
              How we <span className="italic text-[#FFB99D]">help.</span>
            </h2>
            <p className="mt-2 max-w-lg text-sm leading-6 text-white/60">
              Every request is handled with care, from first contact to
              follow-up.
            </p>
          </div>

          <ol className="grid border-t border-white/20 sm:grid-cols-2 lg:grid-cols-4">
            {steps.map((step, index) => (
              <li
                key={step}
                className="border-b border-white/20 px-4 py-4 transition-colors hover:bg-white/[0.035] sm:border-r sm:px-5 lg:border-b-0"
              >
                <CardIcon label={step} inverse small />
                <span className="font-mono text-2xl text-[#FFB99D]">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <p className="mt-3 max-w-[200px] text-sm font-semibold leading-6 text-white/80">
                  {step}
                </p>
                <div className="mt-3 h-px w-7 bg-[#DE511C]" />
              </li>
            ))}
          </ol>

          <Link
            href="/volunteer"
            className="mt-6 inline-flex items-center gap-5 rounded-sm border border-white/30 px-5 py-2.5 text-sm font-semibold text-white no-underline transition-colors hover:border-[#DE511C] hover:bg-[#DE511C]"
          >
            Serve your community <span>↗</span>
          </Link>
        </div>
      </section>
    </main>
  );
}
