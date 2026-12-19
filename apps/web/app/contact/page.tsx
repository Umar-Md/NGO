import { RequestForm } from "../../components/RequestForm";
export default function Page() {
  return (
    <section className="wrap grid gap-6">
      <h1>Contact us</h1>
      <p>
        In immediate danger? <a href="tel:112">Call 112</a>. Guidance is free.
        Never share OTPs or bank details.
      </p>
      <p>K-11, Old Gobind Pura Extn., Gali No.6, Delhi - 110051</p>
      <p>
        Contact details supplied in the blueprint: 85005 22238 / +91 99896
        63776. Verification pending.
      </p>
      <RequestForm kind="contact" />
    </section>
  );
}
