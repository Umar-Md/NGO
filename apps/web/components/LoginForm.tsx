"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { ArrowRight, Eye, EyeOff, LoaderCircle } from "lucide-react";
import { api } from "../lib/payments";

export function LoginForm() {
  const router = useRouter();
  const [busy, setBusy] = useState(false);
  const [visible, setVisible] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    const controller = new AbortController();
    fetch("/api/members/me", { cache: "no-store", signal: controller.signal })
      .then((response) => {
        if (response.ok) router.replace("/profile");
      })
      .catch(() => {});
    return () => controller.abort();
  }, [router]);

  return (
    <form
      className="w-full"
      aria-label="Member login"
      onSubmit={async (event) => {
        event.preventDefault();
        if (busy) return;
        const data = new FormData(event.currentTarget);
        setBusy(true);
        setError("");
        try {
          await api("/api/members/login", {
            email: String(data.get("email")).trim(),
            password: String(data.get("password")),
          });
          router.replace("/profile");
          router.refresh();
        } catch (cause) {
          setError(
            cause instanceof Error
              ? cause.message
              : "Unable to sign in. Please try again.",
          );
          setBusy(false);
        }
      }}
    >
      <label
        className="mb-5 grid gap-2 text-sm font-medium text-brand-ink"
        htmlFor="login-email"
      >
        Email address
        <input
          id="login-email"
          name="email"
          type="email"
          autoComplete="username"
          autoCapitalize="none"
          spellCheck={false}
          maxLength={254}
          required
          className="min-h-13 bg-white"
        />
      </label>
      <label
        className="mb-2 block text-sm font-medium text-brand-ink"
        htmlFor="login-password"
      >
        Password
      </label>
      <div className="relative">
        <input
          id="login-password"
          name="password"
          type={visible ? "text" : "password"}
          autoComplete="current-password"
          maxLength={128}
          required
          className="min-h-13 bg-white pr-14"
        />
        <button
          type="button"
          aria-label={visible ? "Hide password" : "Show password"}
          aria-pressed={visible}
          aria-controls="login-password"
          onClick={() => setVisible((value) => !value)}
          className="absolute inset-y-1 right-1 grid w-11 place-items-center rounded-md text-brand-muted transition-colors hover:bg-brand-light hover:text-brand-ink"
        >
          {visible ? (
            <EyeOff size={19} aria-hidden="true" />
          ) : (
            <Eye size={19} aria-hidden="true" />
          )}
        </button>
      </div>
      {error && (
        <p
          role="alert"
          className="mt-4 rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-800"
        >
          {error}
        </p>
      )}
      <button
        type="submit"
        disabled={busy}
        className="mt-7 flex min-h-13 w-full items-center justify-center gap-3 rounded-lg bg-brand-navy px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-brand-ink disabled:cursor-wait"
      >
        {busy ? (
          <>
            <LoaderCircle
              size={18}
              aria-hidden="true"
              className="animate-spin motion-reduce:animate-none"
            />
            Signing in…
          </>
        ) : (
          <>
            Login <ArrowRight size={17} aria-hidden="true" />
          </>
        )}
      </button>
      <p className="mt-7 border-t border-brand-line pt-6 text-center text-sm text-brand-muted">
        New to People&apos;s Voice?{" "}
        <Link
          href="/register"
          className="font-semibold text-brand-action underline decoration-brand-action/30 underline-offset-4 hover:decoration-brand-action"
        >
          Create an account
        </Link>
      </p>
    </form>
  );
}
