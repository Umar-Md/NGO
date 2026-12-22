import { RequestForm } from "../../components/RequestForm";
export const metadata = { title: "Report a case study" };
export default function Page() {
  return (
    <section className="wrap grid gap-6">
      <p className="eyebrow flex! items-center! gap-2.5! tracking-[0.15em]! [&::before]:[content:'']! [&::before]:w-5! [&::before]:h-0.5! [&::before]:shrink-0! [&::before]:[background:var(--orange)]!">
        Research, documentation & social justice
      </p>
      <h1>Report a case study</h1>
      <p className="max-w-3xl">
        Share an anonymised account of a community issue, what you observed,
        action already taken and recommendations. Reports go privately to the
        administration team for review; submission does not publish the story.
      </p>
      <p className="panel rounded-[12px]! border-[var(--line)]! shadow-[0_6px_20px_#1b285004]! [a&]:no-underline! [a&]:[transition:transform_0.25s,_border-color_0.25s,_box-shadow_0.25s]! [a&:hover]:[transform:translateY(-5px)]! [a&:hover]:border-[var(--orange)]! [a&:hover]:shadow-[0_16px_35px_#1b285012]!">
        Do not include victim names, identifying information about children,
        identity numbers, medical records or confidential evidence. Use general
        locations and descriptions. For immediate danger, contact emergency
        services directly.
      </p>
      <RequestForm kind="case-study" />
    </section>
  );
}
