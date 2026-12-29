import { MembershipForm } from "../../components/MembershipForm";
import Link from "next/link";

export const metadata = { title: "Registration" };

export default function RegistrationPage() {
  return (
    <section className="wrap grid gap-8">
      <header className="grid gap-4">
        <p className="text-sm font-medium text-brand-muted">
          Become part of People&apos;s Voice
        </p>
        <h1 className="m-0">Create your account.</h1>
        <p className="max-w-xl text-brand-muted">
          Join a community committed to dignity, equality and justice. Tell us a
          little about yourself to get started.
        </p>
        <p className="text-sm text-brand-muted">
          Already registered?{" "}
          <Link
            className="font-semibold text-brand-action underline underline-offset-4"
            href="/login"
          >
            Login
          </Link>
        </p>
      </header>
      <MembershipForm />
      <p className="text-sm text-brand-muted">
        Read our{" "}
        <Link
          className="underline underline-offset-4"
          href="/membership/policy"
        >
          membership policies
        </Link>{" "}
        for contribution and membership information.
      </p>
    </section>
  );
}
