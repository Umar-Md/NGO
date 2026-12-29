import { SectionLinks } from "../../components/SectionLinks";
import { PublishedContent } from "../../components/PublishedContent";
export const metadata = { title: "Media room" };
export default function Page() {
  return (
    <section className="wrap grid gap-7">
      <p className="section-label inline-flex w-fit rounded-full border border-brand-line bg-brand-paper/80 px-3 py-1 text-xs leading-5 font-medium tracking-normal text-brand-muted">
        Information, stories & organisational updates
      </p>
      <h1>Media room</h1>
      <p>
        Find approved announcements, press releases, publications, archived
        materials and photographs. Case-study submissions remain private until
        separately reviewed, consented and approved for publication.
      </p>
      <SectionLinks
        links={[
          ["Announcements", "/stories"],
          ["Press releases", "/media/press-releases"],
          ["Publications", "/media/publications"],
          ["Archives", "/media/archives"],
          ["Gallery", "/gallery"],
          ["Events & campaigns", "/events"],
        ]}
      />
      <h2>Latest announcements</h2>
      <PublishedContent
        kind="announcement"
        empty="No organisational announcements have been published yet."
      />
    </section>
  );
}
