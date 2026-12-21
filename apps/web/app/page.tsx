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
      <section
        id="organisation-guide"
        className="wrap grid gap-6"
        aria-labelledby="organisation-guide-heading"
      >
        <p className="eyebrow">Explore People's Voice</p>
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
        className="wrap grid gap-7"
        aria-labelledby="donate-heading"
      >
        <p className="eyebrow">Be part of the change</p>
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
      <section className="bg-[#14562B] text-[#F7F5EC]">
        <div className="mx-auto grid max-w-[1280px] gap-8 px-6 py-16 md:py-20">
          <div className="max-w-2xl">
            <p className="eyebrow !text-[#E2C45B]">A clear, careful process</p>
            <h2 className="mt-2 !text-white">How we help</h2>
            <p className="text-white/75">
              Every request is handled with care, from first contact to
              follow-up.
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
