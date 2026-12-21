import { ContentLanding } from "../../components/ContentLanding";
export const metadata = { title: "Events" };
export default function Page() {
  return (
    <ContentLanding
      title="Events & campaigns"
      intro="Browse published campaigns, awareness meetings and events. Check the date and contact the organisation for current arrangements before attending."
      kind="event"
      empty="No confirmed events have been published at present."
    />
  );
}
