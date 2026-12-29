import { RequestForm } from "../../components/RequestForm";
export const metadata = { title: "Report a case study" };
export default function Page() {
  return (
    <section className="wrap grid gap-6">
      <p className="section-label inline-flex w-fit rounded-full border border-brand-line bg-brand-paper/80 px-3 py-1 text-xs leading-5 font-medium tracking-normal text-brand-muted">
        Research, documentation & social justice
      </p>
      <h1>Report a case study</h1>
      <p className="max-w-3xl">
        Share an anonymised account of a community issue, what you observed,
        action already taken and recommendations. Reports go privately to the
        administration team for review; submission does not publish the story.
      </p>
      <p className="panel rounded-xl border-brand-line shadow-[0_6px_20px_#1b285004]">
        Do not include victim names, identifying information about children,
        identity numbers, medical records or confidential evidence. Use general
        locations and descriptions. For immediate danger, contact emergency
        services directly.
      </p>
      <RequestForm kind="case-study" />
    </section>
  );
}
