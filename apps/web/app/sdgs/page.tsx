import Link from "next/link";
import { sdgGoals } from "../../content/organization";
export const metadata = { title: "Sustainable Development Goals" };
export default function Page() {
  return (
    <article className="wrap grid gap-7">
      <p className="eyebrow flex items-center gap-2.5 tracking-[0.15em] before:w-5 before:h-0.5 before:shrink-0 before:bg-brand-orange">
        Social development & shared responsibility
      </p>
      <h1>
        17 goals.
        <br />A shared future.
      </h1>
      <p className="max-w-3xl">
        The United Nations framework contains 17 Sustainable Development Goals
        and 169 targets. We use it to organise proposed rights-awareness and
        community-welfare focus areas.{" "}
        <a
          className="underline"
          href="https://sdgs.un.org/2030agenda"
          target="_blank"
          rel="noreferrer"
        >
          Read the UN 2030 Agenda
        </a>
        .
      </p>
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {sdgGoals.map(([name, focus], index) => (
          <article
            key={name}
            className="panel grid gap-3 rounded-xl border-brand-line shadow-[0_6px_20px_#1b285004]"
          >
            <p className="eyebrow flex items-center gap-2.5 tracking-[0.15em] before:w-5 before:h-0.5 before:shrink-0 before:bg-brand-orange">
              Goal {index + 1}
            </p>
            <h3>{name}</h3>
            <p>{focus}</p>
            <a
              className="text-sm underline"
              href={`https://sdgs.un.org/goals/goal${index + 1}`}
              target="_blank"
              rel="noreferrer"
            >
              Official goal information
            </a>
          </article>
        ))}
      </div>
      <p>
        These are development themes, rather than claims of completed projects
        or UN affiliation. Published campaigns and events can be found under{" "}
        <Link href="/activities" className="underline">
          Activities
        </Link>
        .
      </p>
      <div className="flex flex-wrap gap-3">
        <Link
          href="/donate"
          className="btn rounded-lg bg-brand-action shadow-[0_6px_0_#1b285010] gap-4 hover:not-disabled:bg-brand-ink hover:not-disabled:shadow-[0_10px_24px_#1b285026]"
        >
          Support community welfare
        </Link>
        <Link
          href="/partner"
          className="amount-choice rounded-[7px] [&.selected]:bg-brand-navy [&.selected]:border-brand-navy"
        >
          Explore a partnership
        </Link>
      </div>
    </article>
  );
}
