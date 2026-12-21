import Link from "next/link";
import { name, address, disclaimer } from "../content/site";
export function Footer() {
  return (
    <footer className="border-t-4 border-[#C9A227] bg-[#0F3E20] text-[#F7F5EC]">
      <div className="wrap grid gap-10 md:grid-cols-[1.2fr_1fr]">
        <div className="max-w-xl">
          <p className="eyebrow !text-[#D9C271]">People. Dignity. Justice.</p>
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
              className="w-fit text-sm text-white/80 no-underline transition hover:text-[#E2C45B]"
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
