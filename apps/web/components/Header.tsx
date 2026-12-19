import Link from "next/link";
import { helplines } from "../content/site";
export function Header() {
  return (
    <>
      <a className="skip" href="#main">
        Skip to content
      </a>
      <div className="emergency px-4 py-2 flex flex-wrap justify-center gap-x-5 gap-y-1 text-sm">
        {helplines.map(([label, num]) => (
          <a key={num} href={"tel:" + num}>
            {label} <b>{num}</b>
          </a>
        ))}
      </div>
      <header className="wrap flex flex-wrap items-center justify-between gap-5">
        <Link href="/" className="font-bold text-2xl">
          PV<span className="text-orange-500">–</span>HRO
        </Link>
        <nav
          aria-label="Main navigation"
          className="flex flex-wrap gap-4 text-sm"
        >
          {[
            ["About", "about"],
            ["Our work", "programs"],
            ["Resources", "resources"],
            ["Get involved", "volunteer"],
            ["News", "stories"],
            ["Contact", "contact"],
          ].map(([n, p]) => (
            <Link key={p} href={"/" + p}>
              {n}
            </Link>
          ))}
        </nav>
        <Link className="btn" href="/get-help">
          Get free guidance
        </Link>
      </header>
    </>
  );
}
