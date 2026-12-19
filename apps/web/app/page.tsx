import Link from "next/link";
import { tagline, steps, mission } from "../content/site";
import { ProgramCards } from "../components/ProgramCards";
import { Scale } from "lucide-react";
export default function Home() {
  return (
    <>
      <section className="hero">
        <div className="wrap grid items-center gap-12 lg:grid-cols-[2fr_1fr]">
          <div className="grid gap-6">
            <p className="eyebrow text-orange-300">
              Dignity • Equality • Justice
            </p>
            <h1>{tagline}</h1>
            <p className="max-w-xl text-xl">
              Free guidance, awareness and referral to help you know your rights
              and reach lawful remedies.
            </p>
            <div className="flex flex-wrap gap-4">
              <Link className="btn" href="/get-help">
                Get free guidance
              </Link>
              <Link className="border rounded-lg px-6 py-3" href="/resources">
                Know your rights
              </Link>
            </div>
          </div>
          <div className="hidden lg:grid place-items-center border border-white/30 rounded-full aspect-square">
            <Scale size={150} strokeWidth={1} aria-hidden="true" />
          </div>
        </div>
      </section>
      <section className="wrap grid gap-6">
        <div className="grid gap-4 sm:grid-cols-4">
          {["get-help", "resources", "volunteer", "donate"].map((p) => (
            <Link className="panel font-bold capitalize" href={"/" + p} key={p}>
              {p.replace("-", " ")}
            </Link>
          ))}
        </div>
        <h2>Our purpose</h2>
        <p>{mission}</p>
        <h2>Ten objectives. One shared purpose.</h2>
        <ProgramCards />
      </section>
      <section className="wrap grid gap-6">
        <h2>How help works</h2>
        <ol className="grid gap-3 sm:grid-cols-4 lg:grid-cols-7">
          {steps.map((s, i) => (
            <li className="panel" key={s}>
              <b>{i + 1}</b>
              <p>{s}</p>
            </li>
          ))}
        </ol>
        <Link className="btn w-fit" href="/volunteer">
          Serve your community
        </Link>
      </section>
    </>
  );
}
