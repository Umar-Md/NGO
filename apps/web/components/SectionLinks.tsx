import Link from "next/link";
export function SectionLinks({
  links,
}: {
  links: readonly (readonly [string, string])[];
}) {
  return (
    <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
      {links.map(([label, href], index) => (
        <Link
          className="panel flex items-center justify-between gap-4 no-underline transition hover:border-[#273866]/50 rounded-[12px]! border-[var(--line)]! shadow-[0_6px_20px_#1b285004]! [a&]:no-underline! [a&]:[transition:transform_0.25s,_border-color_0.25s,_box-shadow_0.25s]! [a&:hover]:[transform:translateY(-5px)]! [a&:hover]:border-[var(--orange)]! [a&:hover]:shadow-[0_16px_35px_#1b285012]!"
          key={href}
          href={href}
        >
          <span>
            <span className="eyebrow block flex! items-center! gap-2.5! tracking-[0.15em]! [&::before]:[content:'']! [&::before]:w-5! [&::before]:h-0.5! [&::before]:shrink-0! [&::before]:[background:var(--orange)]!">
              {String(index + 1).padStart(2, "0")} / Explore
            </span>
            <strong className="mt-2 block">{label}</strong>
          </span>
          <span aria-hidden="true">&#8599;</span>
        </Link>
      ))}
    </div>
  );
}
