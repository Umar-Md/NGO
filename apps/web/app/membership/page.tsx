import { MembershipForm } from "../../components/MembershipForm";
export const metadata = { title: "Membership | PV-HRO" };
export default function Page() {
  return (
    <section className="wrap grid gap-6">
      <p className="eyebrow">Belong to something meaningful</p>
      <h1>
        A shared voice.
        <br />A stronger community.
      </h1>
      <MembershipForm />
    </section>
  );
}
