import Link from "next/link";
import { PublishedContent } from "./PublishedContent";
import type { contentKinds } from "@pv/shared";
export function ContentLanding({
  title,
  intro,
  kind,
  empty,
  directory = false,
}: {
  title: string;
  intro: string;
  kind: (typeof contentKinds)[number];
  empty: string;
  directory?: boolean;
}) {
  return (
    <section className="wrap grid gap-6">
      <p className="eyebrow flex! items-center! gap-2.5! tracking-[0.15em]! [&::before]:[content:'']! [&::before]:w-5! [&::before]:h-0.5! [&::before]:shrink-0! [&::before]:[background:var(--orange)]!">
        People's Voice HRO
      </p>
      <h1>{title}</h1>
      <p className="max-w-3xl">{intro}</p>
      <PublishedContent kind={kind} empty={empty} directory={directory} />
      <div className="flex flex-wrap gap-4">
        <Link href="/media" className="underline">
          Media room
        </Link>
        <Link href="/about" className="underline">
          About PV-HRO
        </Link>
        <Link href="/contact" className="underline">
          Contact us
        </Link>
      </div>
    </section>
  );
}
