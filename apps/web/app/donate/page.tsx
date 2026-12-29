import { DonationForm } from "../../components/DonationForm";
export const metadata = { title: "Make a contribution | PV-HRO" };
export default function Page() {
  return (
    <article className="wrap grid gap-6 min-h-[45vh]">
      <p className="section-label inline-flex w-fit rounded-full border border-brand-line bg-brand-paper/80 px-3 py-1 text-xs leading-5 font-medium tracking-normal text-brand-muted">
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
