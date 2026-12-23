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
          className="panel flex items-center justify-between gap-4 transition rounded-xl border-brand-line shadow-[0_6px_20px_#1b285004] no-underline [transition:transform_0.25s,border-color_0.25s,box-shadow_0.25s] hover:-translate-y-1.25 hover:border-brand-orange hover:shadow-[0_16px_35px_#1b285012]"
          key={href}
          href={href}
        >
          <span>
            <span className="eyebrow flex items-center gap-2.5 tracking-[0.15em] before:w-5 before:h-0.5 before:shrink-0 before:bg-brand-orange">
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
