import { mission, vision } from "../../content/site";
export const metadata = { title: "About PV-HRO" };
export default function Page() {
  return (
    <article className="wrap grid gap-6">
      <h1>About PV-HRO</h1>
      <p>
        We work with communities to promote human dignity, equality and access
        to justice.
      </p>
      <h2>Mission</h2>
      <p>{mission}</p>
      <h2>Vision</h2>
      <p>{vision}</p>
      <h2>Core values</h2>
      <p>
        Human dignity, equality, non-discrimination, constitutional values,
        transparency, confidentiality and informed consent.
      </p>
    </article>
  );
}
