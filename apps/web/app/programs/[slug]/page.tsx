import programs from "../../../content/programs.json";
import { notFound } from "next/navigation";
import Link from "next/link";
export function generateStaticParams() {
  return programs.map((p) => ({ slug: p.slug }));
}
export default async function Page({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const p = programs.find((p) => p.slug === slug);
  if (!p) notFound();
  return (
    <article className="wrap grid gap-6">
      <h1>{p.title}</h1>
      <p>{p.description}</p>
      <h2>Planned activities</h2>
      <ol className="list-decimal pl-6">
        {p.steps.map((s) => (
          <li key={s}>{s}</li>
        ))}
      </ol>
      <h2>Intended outcome</h2>
      <p>{p.outcome}</p>
      <Link className="btn w-fit" href="/volunteer">
        Get involved
      </Link>
    </article>
  );
}
