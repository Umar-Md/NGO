import Link from "next/link";
import programs from "../content/programs.json";
import { ArrowUpRight } from "lucide-react";
export function ProgramCards() {
  return (
    <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
      {programs.map((p, i) => (
        <Link
          className="panel grid gap-4"
          href={"/programs/" + p.slug}
          key={p.slug}
        >
          <span className="eyebrow">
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
