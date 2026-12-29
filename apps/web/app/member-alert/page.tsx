import { MemberAlert } from "../../components/MemberAlert";
import { PublishedContent } from "../../components/PublishedContent";
export const metadata = { title: "Member red alert" };
export default function Page() {
  return (
    <section className="wrap grid gap-7">
      <p className="section-label inline-flex w-fit rounded-full border border-brand-line bg-brand-paper/80 px-3 py-1 text-xs leading-5 font-medium tracking-normal text-brand-muted">
        Member welfare & responsible escalation
      </p>
      <h1>Member red alert</h1>
      <p className="panel rounded-xl border-brand-line shadow-[0_6px_20px_#1b285004]">
        In immediate danger?{" "}
        <a className="font-bold underline" href="tel:112">
          Call 112
        </a>
        . Submitting an alert requests an administrative review; it does not
        send police, medical assistance or an immediate response.
      </p>
      <p>
        Report a member-welfare concern, suspected misuse of membership or a
        matter requiring the organisation's attention. Your alert is associated
        with your signed-in account and is visible to authorised administrators.
      </p>
      <MemberAlert />
      <h2>Member notices</h2>
      <PublishedContent
        kind="announcement"
        empty="There are no published member notices at present."
        tag="members"
      />
    </section>
  );
}
