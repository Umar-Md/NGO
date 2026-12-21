export const metadata = { title: "Know your rights" };
import { SectionLinks } from "../../components/SectionLinks";
import { resourceLinks } from "../../content/organization";
export default function Page() {
  return (
    <article className="wrap grid gap-6 min-h-[45vh]">
      <h1>Know your rights</h1>
      <p>
        Start with official information about rights, grievance channels and
        legal-services support. These resources are general information; contact
        a qualified professional or the relevant authority for advice about a
        specific matter.
      </p>
      <SectionLinks
        links={[
          ["Legal information", "/resources/legal-info"],
          ["Lok Adalat guidance", "/resources/lok-adalat"],
          ["Books & reading", "/resources/books"],
          ["Downloads", "/resources/downloads"],
          ["Important links", "/resources/important-links"],
          ["NGO directory", "/resources/ngo-directory"],
        ]}
      />
      <h2>Official information sources</h2>
      <div className="grid gap-4 sm:grid-cols-2">
        {resourceLinks.map(([title, description, url]) => (
          <a
            className="panel no-underline"
            href={url}
            key={url}
            target="_blank"
            rel="noreferrer"
          >
            <h3>{title}</h3>
            <p className="mt-3">{description}</p>
            <span className="mt-3 block text-sm font-semibold underline">
              Visit official website
            </span>
          </a>
        ))}
      </div>
    </article>
  );
}
