import Link from "next/link";
import { name, address, disclaimer } from "../content/site";
export function Footer() {
  return (
    <footer className="bg-[#0A1F5C] text-white">
      <div className="wrap grid gap-6 md:grid-cols-2">
        <div>
          <b>{name}</b>
          <p>{address}</p>
          <p>
            Registration stated in supplied profile: 705/2023 (verification
            pending).
          </p>
        </div>
        <nav className="flex flex-wrap gap-4">
          {[
            "impact",
            "team",
            "events",
            "gallery",
            "donate",
            "privacy",
            "terms",
            "transparency",
            "membership",
            "admin",
          ].map((p) => (
            <Link key={p} href={"/" + p}>
              {p}
            </Link>
          ))}
        </nav>
        <p className="md:col-span-2 text-sm">{disclaimer}</p>
      </div>
    </footer>
  );
}
