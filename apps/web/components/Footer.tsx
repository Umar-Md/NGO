import Link from "next/link";
import { name, address, disclaimer } from "../content/site";
export function Footer() {
  return (
    <footer className="site-footer relative overflow-hidden bg-[#111c3b] text-[#f6f7fb]">
      <div className="footer-statement wrap relative border-b border-white/12 pt-12 pb-22.5 text-[clamp(34px,7.5vw,56px)] leading-[1.06] font-medium tracking-[-0.055em] md:py-19 md:text-[clamp(38px,6.5vw,90px)]">
        <span className="text-[#b9c3db]">A fairer world starts</span>
        <br />
        with{" "}
        <em className="font-serif font-normal text-[#ff8b59]">our voice.</em>
        <Link
          className="absolute right-6 bottom-6.25 grid size-12 place-items-center rounded-full border border-white/25 text-[26px] text-[#ffb99d] no-underline transition-[background-color,rotate] duration-200 hover:rotate-45 hover:bg-brand-action hover:text-white md:bottom-19 md:size-22 md:text-[44px]"
          href="/volunteer"
          aria-label="Join us as a volunteer"
        >
          &#8599;
        </Link>
      </div>
      <div className="wrap grid gap-10 pt-10 md:grid-cols-[1.2fr_1fr] md:pt-15">
        <div className="max-w-xl">
          <p className="eyebrow text-[#ffb99d] flex items-center gap-2.5 tracking-[0.15em] before:w-5 before:h-0.5 before:shrink-0 before:bg-brand-orange">
            People. Dignity. Justice.
          </p>
          <h2 className="mt-3 max-w-105 text-3xl leading-[1.2] text-white">
            {name}
          </h2>
          <p className="text-white/75">{address}</p>
          <p className="text-sm text-white/60">
            Registration stated in supplied profile: 705/2023 (verification
            pending).
          </p>
        </div>
        <nav
          aria-label="Footer navigation"
          className="grid grid-cols-2 content-start gap-x-6 gap-y-3.25"
        >
          {[
            ["Get help", "get-help"],
            ["Our work", "programs"],
            ["Resources", "resources"],
            ["Volunteer", "volunteer"],
            ["Partner", "partner"],
            ["News and events", "events"],
            ["Transparency", "transparency"],
            ["Privacy", "privacy"],
            ["Terms", "terms"],
            ["Contact", "contact"],
            ["About PV-HRO", "about"],
            ["Helpline & redressal", "helpline"],
            ["Member red alert", "member-alert"],
            ["Find a representative", "members"],
            ["SDG focus", "sdgs"],
            ["Leadership & governance", "team"],
            ["Media room", "media"],
            ["Activities & campaigns", "activities"],
            ["Report a case study", "case-study"],
            ["Our partners", "partners"],
            ["Downloads", "resources/downloads"],
            ["Membership policies", "membership/policy"],
          ].map(([label, path]) => (
            <Link
              className="w-fit text-xs text-white/80 no-underline transition hover:text-[#ffb99d]"
              key={path}
              href={"/" + path}
            >
              {label}
            </Link>
          ))}
        </nav>
        <p className="border-t border-white/15 pt-5 text-sm text-white/65 md:col-span-2">
          {disclaimer}
        </p>
      </div>
    </footer>
  );
}
