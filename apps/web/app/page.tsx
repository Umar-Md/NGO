import Link from "next/link";
import { DonationForm } from "../components/DonationForm";
import { ProgramCards } from "../components/ProgramCards";
import { HeroSlider } from "../components/HeroSlider";
import { SectionLinks } from "../components/SectionLinks";
import { helplines, mission, steps, vision } from "../content/site";

export default function Home() {
  return (
    <>
      <HeroSlider />
      <div
        className="values-ribbon flex items-center justify-around gap-7 p-[23px_5%] bg-brand-orange text-white overflow-hidden [&_span]:font-serif [&_span]:text-[clamp(18px,2.25vw,34px)] [&_span]:italic [&_span]:whitespace-nowrap [&_i]:text-[28px] [&_i]:not-italic max-md:justify-center max-md:gap-5 max-md:py-[19px] max-md:[&_span]:text-[clamp(14px,4vw,24px)] max-md:[&_span:nth-of-type(3)]:hidden max-md:[&_i]:hidden max-md:[&_span+i]:block max-md:[&_span+i]:text-[20px] max-md:[&_i:last-child]:hidden max-md:[&_i:nth-of-type(2)]:hidden max-[381px]:gap-3.5 max-[381px]:[&_span]:text-[17px]"
        aria-label="Our values"
      >
        <span>Every voice matters.</span>
        <i aria-hidden="true">&#10035;</i>
        <span>Every right counts.</span>
        <i aria-hidden="true">&#10035;</i>
        <span>Dignity for all.</span>
        <i aria-hidden="true">&#10035;</i>
      </div>

      <section
        aria-labelledby="home-helplines"
        className="support-section mx-auto grid max-w-[1280px] gap-4 px-6 py-16 [&_>_div_>_p]:text-brand-muted [&_>_div_>_p]:text-[13px] [&_>_div_>_p]:max-w-105 [&_ul]:gap-0 [&_ul]:border [&_ul]:border-brand-line [&_ul]:rounded-[10px] [&_ul]:overflow-hidden [&_ul]:bg-brand-paper [&_li.panel]:border-0 [&_li.panel]:[border-right:1px_solid_var(--line)] [&_li.panel]:rounded-none [&_li.panel]:bg-transparent [&_li.panel]:p-[23px] [&_li.panel]:shadow-none [&_li:last-child]:[border-right:0] [&_a]:text-brand-navy [&_a]:text-[14px] [&_a]:no-underline [&_a:hover]:text-brand-action [&_a:hover]:underline max-md:py-10.5 max-md:[&_li.panel]:p-4.5 max-md:[&_li.panel]:[border-bottom:1px_solid_var(--line)] max-md:[&_li:last-child]:[border-bottom:0]"
      >
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="eyebrow text-brand-navy flex items-center gap-2.5 tracking-[0.15em] before:w-5 before:h-0.5 before:shrink-0 before:bg-brand-orange">
              Immediate support
            </p>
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
            <li
              className="panel rounded-xl border-brand-line shadow-[0_6px_20px_#1b285004]"
              key={number}
            >
              <a className="font-semibold" href={`tel:${number}`}>
                {label}: {number}
              </a>
            </li>
          ))}
        </ul>
      </section>

      <section className="home-editorial mx-auto grid max-w-[1280px] px-6 py-16 md:py-24 pt-4 gap-25 max-md:gap-15">
        <div className="action-grid grid sm:grid-cols-2 lg:grid-cols-4 gap-0 border border-brand-line rounded-xl overflow-hidden [&_>_a.panel]:border-0 [&_>_a.panel]:[border-right:1px_solid_var(--line)] [&_>_a.panel]:rounded-none [&_>_a.panel]:py-7.5 [&_>_a.panel]:px-6 [&_>_a.panel]:bg-[#eeedf3] [&_>_a.panel:last-child]:border-0 [&_>_a.panel:hover]:bg-brand-navy [&_>_a.panel:hover]:transform-none [&_>_a.panel:hover_:is(h3,p,.eyebrow)]:text-white [&_.eyebrow]:flex [&_.eyebrow]:text-[9px] [&_.eyebrow]:tracking-[0.08em] [&_.eyebrow]:justify-between [&_.eyebrow::before]:hidden [&_h3]:mt-6 [&_h3]:text-[25px] max-md:[&_>_a.panel]:py-6 max-md:[&_>_a.panel]:px-5 max-md:[&_>_a.panel]:[border-bottom:1px_solid_var(--line)] max-md:grid-cols-2 max-md:[&_.eyebrow]:text-[8px] max-md:[&_.panel_p]:text-[12px] max-md:[&_h3]:mt-2 max-md:[&_h3]:text-[24px]">
          {[
            [
              "Get free help",
              "/get-help",
              "Confidential guidance and referrals",
            ],
            [
              "Know your rights",
              "/resources",
              "Clear, practical legal awareness",
            ],
            ["Volunteer", "/volunteer", "Put your time and skills to work"],
            ["Partner with us", "/partner", "Build stronger community support"],
          ].map(([label, href, description], index) => (
            <Link
              className="panel group grid content-start gap-3 transition rounded-xl border-brand-line shadow-[0_6px_20px_#1b285004] no-underline [transition:transform_0.25s,border-color_0.25s,box-shadow_0.25s] hover:-translate-y-1.25 hover:border-brand-orange hover:shadow-[0_16px_35px_#1b285012]"
              href={href}
              key={href}
            >
              <span className="eyebrow flex items-center gap-2.5 tracking-[0.15em] before:w-5 before:h-0.5 before:shrink-0 before:bg-brand-orange">
                0{index + 1} / Take action{" "}
                <span
                  className="action-arrow text-[24px] text-brand-action"
                  aria-hidden="true"
                >
                  &#8599;
                </span>
              </span>
              <h3 className="m-0 group-hover:text-brand-navy">{label}</h3>
              <p className="m-0 text-sm text-brand-muted">{description}</p>
            </Link>
          ))}
        </div>

        <div className="purpose-block grid border-brand-navy/10 sm:p-10 md:grid-cols-2 md:items-center md:p-14 relative isolate overflow-hidden rounded-[14px] border-0 min-h-102.5 bg-brand-ink text-[#e0e5ef] p-16 gap-17.5 before:absolute before:-z-1 before:inset-0 before:[background:linear-gradient(90deg,#1b2850_42%,#1b2850e8),url('/images/hero-community-support.jpg')_center_right/cover] after:content-['✳'] after:absolute after:right-[-18px] after:bottom-[-78px] after:text-[320px] after:leading-none after:text-[#de511c15] after:-z-1 [&_h2]:text-brand-paper [&_h2]:text-[clamp(32px,3.5vw,49px)] [&_.eyebrow]:text-[#ffb99d] [&_.purpose-copy]:text-[#cbd3e5] [&_.purpose-copy]:text-[14px] [&_>_div:last-child]:border-brand-orange [&_>_div:last-child_>_p:nth-child(2)]:text-brand-paper [&_>_div:last-child_>_p:nth-child(2)]:text-[28px] [&_>_div:last-child_>_p:last-child]:text-[#b7c1d9] max-[1051px]:p-10 max-[1051px]:gap-10 max-md:py-8 max-md:px-6.5 max-md:gap-8 max-md:[&_>_div:last-child_>_p:nth-child(2)]:text-[24px]">
          <div>
            <p className="eyebrow flex items-center gap-2.5 tracking-[0.15em] before:w-5 before:h-0.5 before:shrink-0 before:bg-brand-orange">
              Our purpose
            </p>
            <h2 className="mt-3">Dignity is where justice begins.</h2>
            <p className="mt-5 purpose-copy">{mission}</p>
            <Link
              className="btn mt-3 w-fit rounded-lg bg-brand-action shadow-[0_6px_0_#1b285010] gap-4 hover:not-disabled:bg-brand-ink hover:not-disabled:shadow-[0_10px_24px_#1b285026]"
              href="/about"
            >
              Discover PV-HRO
            </Link>
          </div>
          <div className="border-l-2 border-brand-orange pl-6 sm:pl-8">
            <p className="eyebrow flex items-center gap-2.5 tracking-[0.15em] before:w-5 before:h-0.5 before:shrink-0 before:bg-brand-orange">
              Our vision
            </p>
            <p className="mt-3 font-serif text-2xl leading-snug text-brand-ink">
              {vision}
            </p>
            <p className="mt-5 text-sm text-brand-muted">
              Awareness. Dignity. Empowerment.
            </p>
          </div>
        </div>

        <div className="grid gap-6">
          <div className="max-w-2xl">
            <p className="eyebrow flex items-center gap-2.5 tracking-[0.15em] before:w-5 before:h-0.5 before:shrink-0 before:bg-brand-orange">
              Our focus
            </p>
            <h2 className="mt-2">Practical support, rooted in human rights.</h2>
          </div>
          <div className="focus-grid grid sm:grid-cols-2 lg:grid-cols-5 gap-0 [border-top:1px_solid_var(--line)] [&_.panel]:bg-transparent [&_.panel]:border-0 [&_.panel]:rounded-none [&_.panel]:shadow-none [&_.panel]:[border-right:1px_solid_var(--line)] [&_.panel]:pt-7.5 [&_.panel:last-child]:[border-right:0] [&_.panel_>_span]:font-sans [&_.panel_>_span]:text-[40px] [&_.panel_>_span]:font-light [&_h3]:text-[19px] max-md:grid-cols-2 max-md:[&_.panel]:[border-bottom:1px_solid_var(--line)] max-md:[&_.panel:last-child]:col-span-full">
            {[
              [
                "Awareness",
                "Make rights and protections easier to understand.",
              ],
              [
                "Access to justice",
                "Help people navigate lawful support channels.",
              ],
              [
                "Protection",
                "Connect vulnerable people with appropriate support.",
              ],
              [
                "Community welfare",
                "Support learning, health, and social inclusion.",
              ],
              [
                "Accountability",
                "Promote responsible, transparent civic action.",
              ],
            ].map(([title, description], index) => (
              <article
                className="panel p-5 rounded-xl border-brand-line shadow-[0_6px_20px_#1b285004]"
                key={title}
              >
                <span className="font-serif text-3xl text-brand-orange">
                  0{index + 1}
                </span>
                <h3 className="mt-4">{title}</h3>
                <p className="text-sm text-brand-muted">{description}</p>
              </article>
            ))}
          </div>
        </div>

        <div className="grid gap-6">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <p className="eyebrow flex items-center gap-2.5 tracking-[0.15em] before:w-5 before:h-0.5 before:shrink-0 before:bg-brand-orange">
                Our work
              </p>
              <h2 className="mt-2">Ten objectives. One shared purpose.</h2>
            </div>
            <Link className="font-semibold text-brand-navy" href="/programs">
              Explore all objectives →
            </Link>
          </div>
          <ProgramCards limit={6} />
        </div>
      </section>
      <section
        id="organisation-guide"
        className="organisation-section wrap grid gap-6 [border-top:1px_solid_var(--line)] pt-16 pb-20 [&_>_p:not(.eyebrow)]:max-w-155 [&_>_p:not(.eyebrow)]:text-brand-muted [&_a.panel]:bg-[#f0eef2] [&_a.panel]:rounded-lg [&_a.panel]:p-5.5 max-md:py-12"
        aria-labelledby="organisation-guide-heading"
      >
        <p className="eyebrow flex items-center gap-2.5 tracking-[0.15em] before:w-5 before:h-0.5 before:shrink-0 before:bg-brand-orange">
          Explore People's Voice
        </p>
        <h2 id="organisation-guide-heading">
          Understand our work. Find your next step.
        </h2>
        <p>
          Explore our mission, guidance services, membership, development
          framework and published organisational information.
        </p>
        <SectionLinks
          links={[
            ["About our organisation", "/about"],
            ["Helpline & redressal", "/helpline"],
            ["Member red alert", "/member-alert"],
            ["Find a representative", "/members"],
            ["SDG focus", "/sdgs"],
            ["Leadership & governance", "/team"],
            ["Activities & campaigns", "/activities"],
            ["Media room", "/media"],
            ["Report a case study", "/case-study"],
          ]}
        />
      </section>
      <section
        id="donate"
        className="donate-section wrap grid gap-7 relative isolate max-w-none px-[max(24px,calc((100vw-1232px)/2))] bg-[#edeef5] [border-top:1px_solid_var(--line)] before:absolute before:-z-1 before:inset-0 before:[background:radial-gradient(ellipse_at_100%_0,#de511c16,transparent_55%)] before:pointer-events-none [&_>_h2]:text-[clamp(44px,6vw,76px)] [&_>_h2]:max-w-175 [&_>_p:not(.eyebrow)]:max-w-150 [&_form]:shadow-[0_20px_60px_#1b28500b] max-md:py-12"
        aria-labelledby="donate-heading"
      >
        <p className="eyebrow flex items-center gap-2.5 tracking-[0.15em] before:w-5 before:h-0.5 before:shrink-0 before:bg-brand-orange">
          Be part of the change
        </p>
        <h2 id="donate-heading">Give hope a voice.</h2>
        <p>
          Contribute here, or{" "}
          <Link className="underline" href="/membership">
            become a member
          </Link>{" "}
          and serve your community.
        </p>
        <DonationForm />
      </section>
      <section className="process-section text-[#f6f7fb] relative overflow-hidden bg-brand-navy before:absolute before:w-137.5 before:h-137.5 before:border before:border-[#ffffff15] before:rounded-full before:top-[-340px] before:right-[-100px] before:pointer-events-none before:shadow-[0_0_0_70px_#ffffff03,0_0_0_140px_#ffffff03] [&_ol]:gap-0 [&_ol_li]:border-0 [&_ol_li]:[border-left:1px_solid_#ffffff35] [&_ol_li]:rounded-none [&_ol_li]:bg-transparent [&_ol_b]:text-[#ffb99d] [&_ol_b]:font-sans [&_ol_b]:font-light [&_ol_b]:text-[38px] [&_a]:rounded-[7px] max-md:[&_ol]:grid-cols-2 max-md:[&_ol]:gap-y-5">
        <div className="mx-auto grid max-w-[1280px] gap-8 px-6 py-16 md:py-20">
          <div className="max-w-2xl">
            <p className="eyebrow text-[#ffb99d] flex items-center gap-2.5 tracking-[0.15em] before:w-5 before:h-0.5 before:shrink-0 before:bg-brand-orange">
              A clear, careful process
            </p>
            <h2 className="mt-2 text-white">How we help</h2>
            <p className="text-white/75">
              Every request is handled with care, from first contact to
              follow-up.
            </p>
          </div>
          <ol className="grid gap-3 sm:grid-cols-4 lg:grid-cols-7">
            {steps.map((s, i) => (
              <li
                className="rounded-2xl border border-white/20 bg-white/6 p-5"
                key={s}
              >
                <b className="font-serif text-3xl font-normal text-[#ffb99d]">
                  {String(i + 1).padStart(2, "0")}
                </b>
                <p className="mt-4 text-sm font-semibold text-white">{s}</p>
              </li>
            ))}
          </ol>
          <Link
            className="inline-flex min-h-12 w-fit items-center rounded-full bg-[#f6f7fb] px-6 py-3 font-semibold text-brand-navy no-underline transition hover:bg-[#ffb99d]"
            href="/volunteer"
          >
            Serve your community →
          </Link>
        </div>
      </section>
    </>
  );
}
