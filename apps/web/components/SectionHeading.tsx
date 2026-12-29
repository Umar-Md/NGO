import type { ReactNode } from "react";

export function SectionHeading({
  index,
  label,
  children,
}: {
  index: string;
  label: string;
  children: ReactNode;
}) {
  return (
    <div className="flex items-start gap-5 border-t border-brand-line pt-8 sm:gap-8 sm:pt-10">
      <span
        className="pt-1 font-serif text-2xl leading-none font-normal text-brand-action/70 italic tabular-nums sm:text-[28px]"
        aria-hidden="true"
      >
        {index}
      </span>
      <div className="min-w-0 max-w-3xl">
        <p className="mb-2 text-sm leading-6 font-medium text-brand-muted">
          {label}
        </p>
        <h2 className="m-0 text-section leading-[1.12] tracking-[-0.045em]">
          {children}
        </h2>
      </div>
    </div>
  );
}
