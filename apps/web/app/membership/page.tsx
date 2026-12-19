import { RequestForm } from "../../components/RequestForm";
export default function Page() {
  return (
    <section className="wrap grid gap-6">
      <h1>Membership enquiry</h1>
      <p>
        In immediate danger? <a href="tel:112">Call 112</a>. Guidance is free.
        Never share OTPs or bank details.
      </p>
      <RequestForm kind="membership" />
    </section>
  );
}
