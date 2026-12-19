import Link from "next/link";
import { ProgramCards } from "../components/ProgramCards";
import { HeroArtwork } from "../components/HeroArtwork";
import { helplines, mission, steps, vision } from "../content/site";

export default function Home() {
  return (
    <>
      <section className="home-hero relative isolate flex min-h-0 flex-col overflow-hidden bg-[#14562B] text-[#F5EFE0] md:min-h-[min(790px,calc(100svh-126px))]">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_75%_48%,rgba(95,173,65,0.22),transparent_44%)]"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_8%_12%,rgba(95,173,65,0.12),transparent_38%)]"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-36 -top-[22rem] -z-10 hidden size-[min(62vw,780px)] rounded-full border border-[#F5EFE0]/10 shadow-[0_0_0_44px_rgba(245,239,224,0.02),0_0_0_96px_rgba(245,239,224,0.02)] md:block"
        />
        <div className="mx-auto grid w-full max-w-[1420px] flex-1 grid-cols-1 items-center gap-0 px-6 pb-3 pt-12 md:grid-cols-[minmax(0,0.92fr)_minmax(0,1.08fr)] md:gap-[clamp(12px,3.5vw,52px)] md:px-10 md:py-[clamp(38px,7vh,78px)]">
          <div className="relative z-10 max-w-[590px] py-0 md:py-5">
            <p className="mb-[26px] flex items-center gap-3 text-[0.68rem] font-semibold uppercase leading-relaxed tracking-[0.14em] text-[#F5EFE0]/80 max-[420px]:text-[0.62rem] max-[420px]:tracking-[0.1em]">
              <span
                aria-hidden="true"
                className="size-[7px] shrink-0 rounded-full bg-[#C9A227] shadow-[0_0_15px_rgba(201,162,39,0.7)]"
              />
              People’s Voice Human Rights Organization
            </p>
            <h1 className="m-0 font-serif text-[clamp(3.2rem,6.15vw,6rem)] font-medium leading-[0.99] tracking-[-0.065em] text-[#F5EFE0] max-md:text-[clamp(3.25rem,11vw,5rem)] max-[420px]:text-[clamp(3rem,11.6vw,3.7rem)]">
              Every Voice
              <br />
              Deserves to
              <br />
              Be <em className="font-normal text-[#C9A227]">Heard.</em>
            </h1>
            <p className="mt-5 max-w-[475px] text-base leading-[1.75] text-[#F5EFE0]/85 sm:text-lg">
              Advancing human rights, empowering communities, and helping people
              find the guidance and support they need.
            </p>
            <div className="mt-6 flex flex-wrap items-center gap-3 md:mt-8">
              <Link
                className="inline-flex min-h-[54px] items-center justify-center gap-4 rounded border border-transparent bg-[#F5EFE0] px-5 py-3 text-sm font-semibold text-[#14562B] no-underline transition hover:-translate-y-0.5 hover:border-[#C9A227] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#C9A227]"
                href="/get-help"
              >
                Get Free Guidance
                <span aria-hidden="true">↗</span>
              </Link>
              <Link
                className="inline-flex min-h-[54px] items-center justify-center rounded border border-[#F5EFE0]/45 px-5 py-3 text-sm font-semibold text-[#F5EFE0] no-underline transition hover:-translate-y-0.5 hover:border-[#F5EFE0] hover:bg-[#F5EFE0]/10 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#C9A227]"
                href="/resources"
              >
                Know Your Rights
              </Link>
              <Link
                className="inline-flex min-h-[54px] items-center justify-center rounded border border-[#F5EFE0]/45 px-5 py-3 text-sm font-semibold text-[#F5EFE0] no-underline transition hover:-translate-y-0.5 hover:border-[#F5EFE0] hover:bg-[#F5EFE0]/10 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#C9A227]"
                href="/volunteer"
              >
                Volunteer
              </Link>
            </div>
            <p className="mt-6 flex items-center gap-2.5 text-xs tracking-[0.08em] text-[#F5EFE0]/75 md:mt-8">
              <span aria-hidden="true" className="text-lg text-[#C9A227]">
                ✳
              </span>
              Awareness. Dignity. Empowerment.
            </p>
          </div>

          <div className="relative grid min-w-0 place-items-center md:my-auto md:self-stretch">
            <HeroArtwork />
            <div className="absolute bottom-[8%] right-0 grid gap-1 text-right text-[0.65rem] uppercase tracking-[0.08em] text-[#F5EFE0]/75 md:right-[2%]">
              <span className="text-[#F5EFE0]">01 — 10</span>
              <span>One shared humanity</span>
            </div>
          </div>
        </div>
        <div
          className="mx-auto flex w-[calc(100%_-_3rem)] justify-between gap-4 border-t border-[#F5EFE0]/20 py-4 text-[0.65rem] uppercase tracking-[0.08em] text-[#F5EFE0]/70 max-md:w-[calc(100%_-_2.5rem)] max-[760px]:text-[0.58rem] [&>span:nth-child(2)]:max-[760px]:hidden md:max-w-[1336px] md:py-5"
          aria-hidden="true"
        >
          <span>Delhi, India</span>
          <span>For dignity, equality &amp; justice</span>
          <span>Scroll to discover ↓</span>
        </div>
      </section>

      <section
        aria-labelledby="home-helplines"
        className="mx-auto grid max-w-[1280px] gap-4 px-6 py-10"
      >
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="eyebrow text-[#14562B]">Immediate support</p>
            <h2 id="home-helplines" className="mt-2">
              Need urgent help?
            </h2>
          </div>
          <p className="max-w-xl">
            If someone is in immediate danger, contact emergency services
            directly. PV-HRO is an independent NGO, not an emergency service.
          </p>
        </div>
        <ul className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {helplines.map(([label, number]) => (
            <li className="panel" key={number}>
              <a className="font-semibold" href={`tel:${number}`}>
                {label}: {number}
              </a>
            </li>
          ))}
        </ul>
      </section>

      <section className="mx-auto grid max-w-[1280px] gap-10 px-6 py-16 md:py-24">
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {[
            ["Get free help", "/get-help", "Confidential guidance and referrals"],
            ["Know your rights", "/resources", "Clear, practical legal awareness"],
            ["Volunteer", "/volunteer", "Put your time and skills to work"],
            ["Partner with us", "/partner", "Build stronger community support"],
          ].map(([label, href, description], index) => (
            <Link
              className="panel group grid content-start gap-3 no-underline transition hover:-translate-y-1 hover:border-[#5FAD41]/45"
              href={href}
              key={href}
            >
              <span className="eyebrow">0{index + 1} / Take action</span>
              <h3 className="m-0 group-hover:text-[#14562B]">{label}</h3>
              <p className="m-0 text-sm text-[#647168]">{description}</p>
            </Link>
          ))}
        </div>

        <div className="grid gap-8 rounded-[28px] border border-[#14562B]/10 bg-[#E8EFE2] p-7 sm:p-10 md:grid-cols-2 md:items-center md:p-14">
          <div>
            <p className="eyebrow">Our purpose</p>
            <h2 className="mt-3">Dignity is where justice begins.</h2>
            <p className="mt-5 text-[#43564A]">{mission}</p>
            <Link className="btn mt-3 w-fit" href="/about">
              Discover PV-HRO
            </Link>
          </div>
          <div className="border-l-2 border-[#C9A227] pl-6 sm:pl-8">
            <p className="eyebrow">Our vision</p>
            <p className="mt-3 font-serif text-2xl leading-snug text-[#183629]">
              {vision}
            </p>
            <p className="mt-5 text-sm text-[#647168]">
              Awareness. Dignity. Empowerment.
            </p>
          </div>
        </div>

        <div className="grid gap-6">
          <div className="max-w-2xl">
            <p className="eyebrow">Our focus</p>
            <h2 className="mt-2">Practical support, rooted in human rights.</h2>
          </div>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
            {[
              ["Awareness", "Make rights and protections easier to understand."],
              ["Access to justice", "Help people navigate lawful support channels."],
              ["Protection", "Connect vulnerable people with appropriate support."],
              ["Community welfare", "Support learning, health, and social inclusion."],
              ["Accountability", "Promote responsible, transparent civic action."],
            ].map(([title, description], index) => (
              <article className="panel !p-5" key={title}>
                <span className="font-serif text-3xl text-[#C9A227]">
                  0{index + 1}
                </span>
                <h3 className="mt-4">{title}</h3>
                <p className="text-sm text-[#647168]">{description}</p>
              </article>
            ))}
          </div>
        </div>

        <div className="grid gap-6">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <p className="eyebrow">Our work</p>
              <h2 className="mt-2">Ten objectives. One shared purpose.</h2>
            </div>
            <Link className="font-semibold text-[#14562B]" href="/programs">
              Explore all objectives →
            </Link>
          </div>
          <ProgramCards />
        </div>
      </section>
      <section className="bg-[#14562B] text-[#F7F5EC]">
        <div className="mx-auto grid max-w-[1280px] gap-8 px-6 py-16 md:py-20">
        <div className="max-w-2xl">
          <p className="eyebrow !text-[#E2C45B]">A clear, careful process</p>
          <h2 className="mt-2 !text-white">How we help</h2>
          <p className="text-white/75">
            Every request is handled with care, from first contact to follow-up.
          </p>
        </div>
        <ol className="grid gap-3 sm:grid-cols-4 lg:grid-cols-7">
          {steps.map((s, i) => (
            <li
              className="rounded-2xl border border-white/20 bg-white/[0.06] p-5"
              key={s}
            >
              <b className="font-serif text-3xl font-normal text-[#E2C45B]">
                {String(i + 1).padStart(2, "0")}
              </b>
              <p className="mt-4 text-sm font-semibold text-white">{s}</p>
            </li>
          ))}
        </ol>
        <Link
          className="inline-flex min-h-12 w-fit items-center rounded-full bg-[#F7F5EC] px-6 py-3 font-semibold text-[#14562B] no-underline transition hover:bg-[#E2C45B]"
          href="/volunteer"
        >
          Serve your community →
        </Link>
        </div>
      </section>
    </>
  );
}
