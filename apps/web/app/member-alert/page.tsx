import { MemberAlert } from "../../components/MemberAlert";
import { PublishedContent } from "../../components/PublishedContent";
export const metadata = { title: "Member red alert" };
export default function Page() {
  return (
    <section className="wrap grid gap-7">
      <p className="eyebrow flex! items-center! gap-2.5! tracking-[0.15em]! [&::before]:[content:'']! [&::before]:w-5! [&::before]:h-0.5! [&::before]:shrink-0! [&::before]:[background:var(--orange)]!">
        Member welfare & responsible escalation
      </p>
      <h1>Member red alert</h1>
      <p className="panel border-red-300 rounded-[12px]! border-[var(--line)]! shadow-[0_6px_20px_#1b285004]! [a&]:no-underline! [a&]:[transition:transform_0.25s,_border-color_0.25s,_box-shadow_0.25s]! [a&:hover]:[transform:translateY(-5px)]! [a&:hover]:border-[var(--orange)]! [a&:hover]:shadow-[0_16px_35px_#1b285012]!">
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
