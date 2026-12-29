import Image from "next/image";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { LoginForm } from "../../components/LoginForm";

export const metadata = { title: "Login" };

export default function LoginPage() {
  return (
    <section className="mx-auto grid min-h-[calc(100svh-94px)] max-w-360 lg:grid-cols-[1.05fr_1fr]">
      <div className="relative isolate hidden min-h-170 overflow-hidden bg-brand-ink p-12 text-white lg:flex lg:flex-col lg:justify-end xl:p-16">
        <Image
          src="/images/hero-community-support.jpg"
          alt=""
          fill
          sizes="50vw"
          className="-z-20 object-cover opacity-45"
        />
        <div className="absolute inset-0 -z-10 bg-linear-to-t from-brand-ink via-brand-ink/60 to-brand-ink/20" />
        <p className="mb-5 text-sm text-white/70">People. Dignity. Justice.</p>
        <h2 className="max-w-lg text-page leading-[1.15] tracking-[-0.04em] text-white">
          A shared voice.
          <br />
          <em className="font-serif font-normal text-[#ffb99d]">
            A stronger community.
          </em>
        </h2>
        <p className="mt-6 max-w-sm text-sm leading-7 text-white/75">
          Your place in a community working for dignity, equality and human
          rights.
        </p>
      </div>
      <div className="flex items-center justify-center px-6 py-12 sm:px-12 sm:py-20 lg:px-14">
        <div className="w-full max-w-100">
          <Link
            href="/"
            className="mb-12 inline-flex items-center gap-2 text-xs font-medium text-brand-muted no-underline hover:text-brand-ink"
          >
            <ArrowLeft size={14} aria-hidden="true" />
            Back to the website
          </Link>
          <h1 className="m-0 text-page leading-[1.15] tracking-[-0.04em]">
            Welcome back.
          </h1>
          <p className="mt-4 mb-9 text-sm leading-7 text-brand-muted">
            Login to view your profile and manage your membership.
          </p>
          <LoginForm />
        </div>
      </div>
    </section>
  );
}
