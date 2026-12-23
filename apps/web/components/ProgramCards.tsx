import Link from "next/link";
import programs from "../content/programs.json";
import { ArrowUpRight } from "lucide-react";
export function ProgramCards({ limit }: { limit?: number }) {
  return (
    <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
      {programs.slice(0, limit).map((p, i) => (
        <Link
          className="program-card panel relative grid min-h-62.5 gap-3 overflow-hidden rounded-xl border-brand-line bg-brand-paper p-7.5 no-underline shadow-[0_6px_20px_#1b285004] transition-[translate,border-color,box-shadow] duration-250 hover:-translate-y-1.25 hover:border-brand-orange hover:shadow-[0_16px_35px_#1b285012] nth-[3n+2]:bg-[#eef0f7] after:absolute after:-right-10 after:-bottom-10 after:size-20 after:rounded-full after:border after:border-brand-orange after:transition-transform after:duration-300 hover:after:scale-250 md:min-h-[275px]"
          href={"/programs/" + p.slug}
          key={p.slug}
        >
          <span className="eyebrow flex items-center gap-2.5 tracking-[0.15em] before:w-5 before:h-0.5 before:shrink-0 before:bg-brand-orange">
            Objective {String(i + 1).padStart(2, "0")}
          </span>
          <h3 className="max-w-[90%] text-[25px]">{p.title}</h3>
          <p className="text-sm text-brand-muted">{p.description}</p>
          <ArrowUpRight
            className="mt-auto text-brand-action"
            aria-hidden="true"
          />
        </Link>
      ))}
    </div>
  );
}
