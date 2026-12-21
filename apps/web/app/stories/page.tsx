import { ContentLanding } from "../../components/ContentLanding";
export const metadata = { title: "Stories and news" };
export default function Page() {
  return (
    <ContentLanding
      title="Stories & announcements"
      intro="Approved organisational updates and consented community stories, including awareness announcements and public notices."
      kind="announcement"
      empty="No approved stories or announcements have been published yet."
    />
  );
}
