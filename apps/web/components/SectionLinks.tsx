import Link from "next/link";
import { CardIcon } from "./CardIcon";
export function SectionLinks({
  links,
}: {
  links: readonly (readonly [string, string])[];
}) {
  return (
    <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
      {links.map(([label, href]) => (
        <Link
          className="group flex items-center justify-between gap-5 rounded-xl border border-brand-line bg-brand-paper px-6 py-5 no-underline transition-[border-color,box-shadow] duration-200 hover:border-brand-navy/40 hover:shadow-[0_8px_24px_#1b285008]"
          key={href}
          href={href}
        >
          <CardIcon label={label + " " + href} />
          <span className="min-w-0 flex-1 text-sm leading-6 font-semibold text-brand-ink">
            {label}
          </span>
          <span
            className="grid size-9 shrink-0 place-items-center rounded-full bg-brand-light text-lg text-brand-navy transition-colors group-hover:bg-brand-navy group-hover:text-white"
            aria-hidden="true"
          >
            &#8599;
          </span>
        </Link>
      ))}
    </div>
  );
}
