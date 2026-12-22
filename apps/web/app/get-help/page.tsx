import { RequestForm } from "../../components/RequestForm";
import { helplines } from "../../content/site";
export default function Page() {
  return (
    <section className="wrap grid gap-6">
      <h1>Get free guidance</h1>
      <p>
        In immediate danger? <a href="tel:112">Call 112</a>. PV-HRO guidance is
        free. Never share OTPs or bank details. PV-HRO is an independent NGO,
        not a government authority or law firm, and cannot guarantee a legal
        outcome.
      </p>
      <section
        aria-labelledby="helplines-heading"
        className="panel grid gap-3 rounded-[12px]! border-[var(--line)]! shadow-[0_6px_20px_#1b285004]! [a&]:no-underline! [a&]:[transition:transform_0.25s,_border-color_0.25s,_box-shadow_0.25s]! [a&:hover]:[transform:translateY(-5px)]! [a&:hover]:border-[var(--orange)]! [a&:hover]:shadow-[0_16px_35px_#1b285012]!"
      >
        <h2 id="helplines-heading">Emergency helplines</h2>
        <ul className="grid gap-2 sm:grid-cols-2">
          {helplines.map(([label, number]) => (
            <li key={number}>
              <a href={`tel:${number}`}>
                {label}: {number}
              </a>
            </li>
          ))}
        </ul>
        <p className="text-sm">
          If someone is in immediate danger, contact emergency services. Confirm
          helpline availability before relying on any number.
        </p>
      </section>
      <RequestForm kind="help" />
      <section aria-labelledby="help-faq" className="grid gap-4">
        <h2 id="help-faq">Frequently asked questions</h2>
        <details className="panel rounded-[12px]! border-[var(--line)]! shadow-[0_6px_20px_#1b285004]! [a&]:no-underline! [a&]:[transition:transform_0.25s,_border-color_0.25s,_box-shadow_0.25s]! [a&:hover]:[transform:translateY(-5px)]! [a&:hover]:border-[var(--orange)]! [a&:hover]:shadow-[0_16px_35px_#1b285012]!">
          <summary>Is PV-HRO guidance free?</summary>
          <p>
            Yes. Do not pay anyone to settle a complaint or request guidance.
          </p>
        </details>
        <details className="panel rounded-[12px]! border-[var(--line)]! shadow-[0_6px_20px_#1b285004]! [a&]:no-underline! [a&]:[transition:transform_0.25s,_border-color_0.25s,_box-shadow_0.25s]! [a&:hover]:[transform:translateY(-5px)]! [a&:hover]:border-[var(--orange)]! [a&:hover]:shadow-[0_16px_35px_#1b285012]!">
          <summary>
            Does submitting a request guarantee a legal outcome?
          </summary>
          <p>
            No. PV-HRO provides awareness, guidance, and referrals, not legal
            representation or a guaranteed result.
          </p>
        </details>
        <details className="panel rounded-[12px]! border-[var(--line)]! shadow-[0_6px_20px_#1b285004]! [a&]:no-underline! [a&]:[transition:transform_0.25s,_border-color_0.25s,_box-shadow_0.25s]! [a&:hover]:[transform:translateY(-5px)]! [a&:hover]:border-[var(--orange)]! [a&:hover]:shadow-[0_16px_35px_#1b285012]!">
          <summary>What information should I include?</summary>
          <p>
            Share only what is needed for a response. Avoid including passwords,
            OTPs, bank details, or unnecessary sensitive information.
          </p>
        </details>
        <details className="panel rounded-[12px]! border-[var(--line)]! shadow-[0_6px_20px_#1b285004]! [a&]:no-underline! [a&]:[transition:transform_0.25s,_border-color_0.25s,_box-shadow_0.25s]! [a&:hover]:[transform:translateY(-5px)]! [a&:hover]:border-[var(--orange)]! [a&:hover]:shadow-[0_16px_35px_#1b285012]!">
          <summary>How long will a response take?</summary>
          <p>
            Response times depend on the issue and staff availability. For
            emergencies, contact the appropriate emergency service directly.
          </p>
        </details>
      </section>
    </section>
  );
}
