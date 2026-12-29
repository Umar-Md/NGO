import Link from "next/link";
import programs from "../content/programs.json";
import {
  ArrowUpRight,
  BookOpen,
  Scale,
  ShieldCheck,
  FileSearch,
  Hand,
  HeartHandshake,
  Landmark,
  Users,
  Megaphone,
  ClipboardCheck,
  type LucideIcon,
} from "lucide-react";

const programIcons: Record<string, LucideIcon> = {
  "objective-1": BookOpen,
  "objective-2": Scale,
  "objective-3": ShieldCheck,
  "objective-4": FileSearch,
  "objective-5": Hand,
  "objective-6": HeartHandshake,
  "objective-7": Landmark,
  "objective-8": Users,
  "objective-9": Megaphone,
  "objective-10": ClipboardCheck,
};

export function ProgramCards({ limit }: { limit?: number }) {
  return (
    <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
      {programs.slice(0, limit).map((program, index) => {
        const Icon = programIcons[program.slug] ?? BookOpen;
        return (
          <Link
            key={program.slug}
            href={"/programs/" + program.slug}
            className="program-card group relative flex items-start gap-4 overflow-hidden rounded-xl border border-brand-line bg-brand-paper p-5 no-underline transition-[background-color,border-color,box-shadow] duration-200 hover:border-brand-orange/35 hover:bg-white hover:shadow-[0_8px_24px_#1b28500a] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brand-orange"
          >
            <span
              className="grid size-11 shrink-0 place-items-center rounded-xl border border-brand-orange/10 bg-brand-orange/7 text-brand-action transition-colors duration-200 group-hover:border-brand-orange/20 group-hover:bg-brand-action group-hover:text-white"
              aria-hidden="true"
            >
              <Icon size={22} strokeWidth={1.65} />
            </span>
            <div className="min-w-0 flex-1">
              <div className="mb-2 flex items-center justify-between gap-3">
                <span className="font-mono text-[10px] leading-4 text-brand-muted tabular-nums">
                  {String(index + 1).padStart(2, "0")} / Our work
                </span>
                <ArrowUpRight
                  size={15}
                  strokeWidth={1.7}
                  aria-hidden="true"
                  className="shrink-0 text-brand-muted/65 transition-[translate,color] duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-brand-action motion-reduce:transform-none"
                />
              </div>
              <h3 className="m-0 text-base leading-snug font-semibold tracking-[-0.015em] text-brand-ink">
                {program.title}
              </h3>
              <p className="mt-2 text-[13px] leading-[1.65] text-brand-muted">
                {program.description}
              </p>
            </div>
          </Link>
        );
      })}
    </div>
  );
}
