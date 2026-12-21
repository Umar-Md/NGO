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
          className="panel flex items-center justify-between gap-4 no-underline transition hover:border-[#14562B]/50"
          key={href}
          href={href}
        >
          <span>
            <span className="eyebrow block">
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
