import Link from "next/link";
import { name, address, disclaimer } from "../content/site";
export function Footer() {
  return (
    <footer className="site-footer border-t-4 border-[#de511c] bg-[#1b2850] text-[#f6f7fb] relative! overflow-hidden! bg-[#111c3b]! border-0! [&_>_.grid]:pt-15! [&_h2]:max-w-105! [&_h2]:leading-[1.2]! [&_nav]:gap-[13px_24px]! [&_nav_a]:text-[12px]! max-[768px]:[&_>_.grid]:pt-10! max-[768px]:[&_nav]:grid-cols-2!">
      <div className="footer-statement wrap relative! text-[clamp(38px,_6.5vw,_90px)]! leading-[1.06]! font-[500]! tracking-[-0.055em]! py-19! [border-bottom:1px_solid_#ffffff20]! [&_>_span]:text-[#b9c3db]! [&_em]:[font-family:Georgia,_serif]! [&_em]:text-[#ff8b59]! [&_em]:font-[400]! [&_>_a]:absolute! [&_>_a]:right-6! [&_>_a]:bottom-19! [&_>_a]:grid! [&_>_a]:place-items-center! [&_>_a]:w-22! [&_>_a]:h-22! [&_>_a]:[border:1px_solid_#ffffff40]! [&_>_a]:rounded-[50%]! [&_>_a]:text-[44px]! [&_>_a]:text-[#ffb99d]! [&_>_a]:no-underline! [&_>_a]:[transition:background_0.2s,_transform_0.2s]! [&_>_a:hover]:[background:var(--orange-dark)]! [&_>_a:hover]:text-[white]! [&_>_a:hover]:[transform:rotate(45deg)]! max-[768px]:py-[48px_90px]! max-[768px]:text-[clamp(34px,_7.5vw,_56px)]! max-[768px]:[&_>_a]:w-12! max-[768px]:[&_>_a]:h-12! max-[768px]:[&_>_a]:text-[26px]! max-[768px]:[&_>_a]:bottom-[25px]!">
        <span>A fairer world starts</span>
        <br />
        with <em>our voice.</em>
        <Link href="/volunteer" aria-label="Join us as a volunteer">
          &#8599;
        </Link>
      </div>
      <div className="wrap grid gap-10 md:grid-cols-[1.2fr_1fr]">
        <div className="max-w-xl">
          <p className="eyebrow !text-[#ffb99d] flex! items-center! gap-2.5! tracking-[0.15em]! [&::before]:[content:'']! [&::before]:w-5! [&::before]:h-0.5! [&::before]:shrink-0! [&::before]:[background:var(--orange)]!">
            People. Dignity. Justice.
          </p>
          <h2 className="mt-3 text-3xl !text-white">{name}</h2>
          <p className="text-white/75">{address}</p>
          <p className="text-sm text-white/60">
            Registration stated in supplied profile: 705/2023 (verification
            pending).
          </p>
        </div>
        <nav
          aria-label="Footer navigation"
          className="grid content-start gap-3 sm:grid-cols-2"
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
              className="w-fit text-sm text-white/80 no-underline transition hover:text-[#ffb99d]"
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
