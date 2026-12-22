import { DonationForm } from "../../components/DonationForm";
export const metadata = { title: "Make a contribution | PV-HRO" };
export default function Page() {
  return (
    <article className="wrap grid gap-6 min-h-[45vh]">
      <p className="eyebrow flex! items-center! gap-2.5! tracking-[0.15em]! [&::before]:[content:'']! [&::before]:w-5! [&::before]:h-0.5! [&::before]:shrink-0! [&::before]:[background:var(--orange)]!">
        Together, we make a difference
      </p>
      <h1>Give hope a voice.</h1>
      <p>
        Support dignity, equality and justice with a voluntary contribution. No
        account needed.
      </p>
      <DonationForm />
    </article>
  );
}
