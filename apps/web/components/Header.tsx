"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { ArrowUpRight, Menu, X } from "lucide-react";

const links = [
  ["Home", "/"],
  ["About", "/about"],
  ["Our Work", "/programs"],
  ["Resources", "/resources"],
  ["Media Room", "/media"],
  ["Contact", "/contact"],
] as const;

export function Header() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const toggle = useRef<HTMLButtonElement>(null);

  useEffect(() => setOpen(false), [pathname]);
  useEffect(() => {
    if (!open) return;
    function closeOnEscape(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setOpen(false);
        toggle.current?.focus();
      }
    }
    document.addEventListener("keydown", closeOnEscape);
    return () => document.removeEventListener("keydown", closeOnEscape);
  }, [open]);

  const active = (href: string) =>
    href === "/"
      ? pathname === "/"
      : pathname === href || pathname.startsWith(href + "/");

  return (
    <>
      <a className="skip" href="#main">
        Skip to content
      </a>
      <header className="site-header sticky top-0 z-50 border-t-[3px] border-b border-t-brand-navy border-b-brand-line bg-brand-paper/95 text-brand-ink backdrop-blur-xl">
        <div className="mx-auto flex w-full max-w-360 items-center justify-between gap-3 px-4 py-3 sm:gap-6 sm:px-8 lg:gap-8">
          <Link
            href="/"
            className="flex shrink-0 items-center gap-2 no-underline sm:gap-2.5"
            aria-label="People's Voice Human Rights Organization — Home"
            onClick={() => setOpen(false)}
          >
            <Image
              src="/images/PVHRO-Logo.png"
              alt=""
              width={64}
              height={64}
              priority
              unoptimized
              className="h-12 w-auto object-contain sm:h-16"
            />
            <span className="text-xs leading-tight font-extrabold tracking-[-0.025em] whitespace-nowrap sm:text-sm">
              PEOPLE&apos;S VOICE
              <small className="mt-1.5 block text-[6px] font-semibold tracking-[0.08em] sm:text-[7px]">
                HUMAN RIGHTS ORGANIZATION
              </small>
            </span>
          </Link>

          <nav
            aria-label="Main navigation"
            className="hidden items-center gap-1 lg:flex"
          >
            {links.map(([label, href]) => (
              <Link
                key={href}
                href={href}
                aria-current={active(href) ? "page" : undefined}
                className={`rounded-lg px-3 py-2.5 text-[13px] font-medium no-underline transition-colors ${active(href) ? "bg-brand-light text-brand-navy" : "text-brand-muted hover:bg-brand-light/60 hover:text-brand-ink"}`}
              >
                {label}
              </Link>
            ))}
          </nav>

          <div className="flex shrink-0 items-center gap-1 sm:gap-3">
            <Link
              href="/login"
              aria-current={pathname === "/login" ? "page" : undefined}
              onClick={() => setOpen(false)}
              className="rounded-lg px-2.5 py-2.5 text-[13px] font-semibold text-brand-ink no-underline transition-colors hover:bg-brand-light sm:px-3"
            >
              Login
            </Link>
            <Link
              href="/#donate"
              className="hidden items-center gap-3 rounded-lg bg-brand-action px-5 py-3 text-[13px] font-semibold text-white no-underline transition-colors hover:bg-brand-ink sm:inline-flex"
            >
              Donate <ArrowUpRight size={16} aria-hidden="true" />
            </Link>
            <button
              ref={toggle}
              type="button"
              aria-label={
                open ? "Close navigation menu" : "Open navigation menu"
              }
              aria-expanded={open}
              aria-controls="mobile-navigation"
              onClick={() => setOpen((value) => !value)}
              className="grid size-10 place-items-center rounded-lg border border-brand-line bg-transparent text-brand-ink transition-colors hover:bg-brand-light lg:hidden"
            >
              {open ? (
                <X size={21} aria-hidden="true" />
              ) : (
                <Menu size={21} aria-hidden="true" />
              )}
            </button>
          </div>
        </div>

        {open && (
          <nav
            id="mobile-navigation"
            aria-label="Mobile navigation"
            className="border-t border-brand-line bg-brand-paper px-5 pt-3 pb-5 shadow-[0_16px_24px_#1b28500a] sm:px-8 lg:hidden"
          >
            <div className="grid gap-1">
              {links.map(([label, href]) => (
                <Link
                  key={href}
                  href={href}
                  aria-current={active(href) ? "page" : undefined}
                  onClick={() => setOpen(false)}
                  className={`flex min-h-12 items-center justify-between rounded-lg px-3 text-sm font-medium no-underline ${active(href) ? "bg-brand-light text-brand-navy" : "text-brand-ink hover:bg-brand-light/60"}`}
                >
                  {label}
                  <ArrowUpRight
                    size={15}
                    aria-hidden="true"
                    className="text-brand-muted"
                  />
                </Link>
              ))}
            </div>
            <Link
              href="/#donate"
              onClick={() => setOpen(false)}
              className="mt-4 flex min-h-12 items-center justify-center gap-3 rounded-lg bg-brand-action px-5 py-3 text-sm font-semibold text-white no-underline sm:hidden"
            >
              Support our work <ArrowUpRight size={16} aria-hidden="true" />
            </Link>
          </nav>
        )}
      </header>
    </>
  );
}
