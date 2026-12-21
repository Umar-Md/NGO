import { ContentLanding } from "../../components/ContentLanding";
export const metadata = { title: "Gallery" };
export default function Page() {
  return (
    <ContentLanding
      title="Gallery"
      intro="Photographs approved for publication with appropriate permissions and captions. Illustrative stock imagery used elsewhere on the site is not presented as documentation of PV-HRO events."
      kind="gallery"
      empty="No consented event photographs have been published yet."
    />
  );
}
