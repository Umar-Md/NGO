import { notFound } from "next/navigation";
import { ContentLanding } from "../../../components/ContentLanding";
const pages = {
  "press-releases": {
    title: "Press releases",
    intro: "Official statements approved for publication by PV-HRO.",
    kind: "press-release",
    empty: "No approved press releases have been published yet.",
  },
  publications: {
    title: "Publications",
    intro:
      "Published awareness materials, reports and other approved resources.",
    kind: "publication",
    empty: "No approved publications have been published yet.",
  },
  archives: {
    title: "Archives",
    intro:
      "Previously published materials preserved for reference, with relevant dates and source links.",
    kind: "archive",
    empty: "No archived materials have been published yet.",
  },
} as const;
export function generateStaticParams() {
  return Object.keys(pages).map((section) => ({ section }));
}
export async function generateMetadata({
  params,
}: {
  params: Promise<{ section: string }>;
}) {
  const { section } = await params;
  return { title: pages[section as keyof typeof pages]?.title || "Media room" };
}
export default async function Page({
  params,
}: {
  params: Promise<{ section: string }>;
}) {
  const { section } = await params;
  const page = pages[section as keyof typeof pages];
  if (!page) notFound();
  return <ContentLanding {...page} />;
}
