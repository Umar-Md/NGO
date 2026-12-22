import Link from "next/link";
import programs from "../content/programs.json";
import { ArrowUpRight } from "lucide-react";
export function ProgramCards({ limit }: { limit?: number }) {
  return (
    <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
      {programs.slice(0, limit).map((p, i) => (
        <Link
          className="program-card panel grid gap-4 rounded-[12px]! border-[var(--line)]! shadow-[0_6px_20px_#1b285004]! [a&]:no-underline! [a&]:[transition:transform_0.25s,_border-color_0.25s,_box-shadow_0.25s]! [a&:hover]:[transform:translateY(-5px)]! [a&:hover]:border-[var(--orange)]! [a&:hover]:shadow-[0_16px_35px_#1b285012]! relative! overflow-hidden! min-h-[275px]! bg-[#fffdf9]! p-7.5! gap-3! [&:nth-child(3n_+_2)]:bg-[#eef0f7]! [&_h3]:text-[25px]! [&_h3]:max-w-[90%]! [&_>_p]:text-[var(--muted)]! [&_>_p]:text-[14px]! [&_>_svg]:mt-[auto]! [&_>_svg]:text-[var(--orange-dark)]! [&::after]:[content:'']! [&::after]:absolute! [&::after]:w-20! [&::after]:h-20! [&::after]:right-[-40px]! [&::after]:bottom-[-40px]! [&::after]:[border:1px_solid_var(--orange)]! [&::after]:rounded-[50%]! [&::after]:[transition:transform_0.3s]! [&:hover::after]:[transform:scale(2.5)]! max-[768px]:min-h-62.5!"
          href={"/programs/" + p.slug}
          key={p.slug}
        >
          <span className="eyebrow flex! items-center! gap-2.5! tracking-[0.15em]! [&::before]:[content:'']! [&::before]:w-5! [&::before]:h-0.5! [&::before]:shrink-0! [&::before]:[background:var(--orange)]!">
            Objective {String(i + 1).padStart(2, "0")}
          </span>
          <h3>{p.title}</h3>
          <p>{p.description}</p>
          <ArrowUpRight aria-hidden="true" />
        </Link>
      ))}
    </div>
  );
}
