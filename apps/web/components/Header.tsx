"use client";

import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";

export function Header() {
  const pathname = usePathname();
  const links = [
    ["Home", "/"],
    ["About", "/about"],
    ["Our work", "/programs"],
    ["Get Help", "/get-help"],
    ["Resources", "/resources"],
    ["Get involved", "/volunteer"],
    ["Membership", "/membership"],
    ["My profile", "/profile"],
    ["Media room", "/media"],
    ["Contact", "/contact"],
  ];

  return (
    <>
      <a className="skip" href="#main">
        Skip to content
      </a>
      <header className="site-header sticky top-0 z-50 border-t-4 border-b border-t-brand-navy border-b-brand-navy/10 bg-brand-paper/95 text-brand-ink backdrop-blur-xl">
        <div className="mx-auto flex w-full max-w-400 items-center justify-between gap-6 px-6 py-3 max-[1350px]:gap-4 max-md:flex-wrap max-md:gap-x-4 max-md:gap-y-1.5 max-md:px-4 max-md:py-2">
          <Link
            href="/"
            className="brand-lockup flex h-18 shrink-0 items-center gap-2.5 no-underline max-md:h-14.5"
            aria-label="People's Voice Human Rights Organization - Home"
          >
            <Image
              src="/images/PVHRO-Logo.png"
              alt="People's Voice Human Rights Organization"
              width={72}
              height={72}
              priority
              unoptimized
              className="h-18 w-auto object-contain max-md:h-14.5"
            />
            <span className="brand-name text-sm leading-[1.2] font-extrabold tracking-[-0.03em] whitespace-nowrap max-[1350px]:hidden max-md:block max-md:text-[13px] max-[380px]:text-[11px]">
              PEOPLE&apos;S VOICE
              <small className="mt-1.25 block text-[7px] font-semibold tracking-[0.09em] max-[380px]:text-[6px]">
                HUMAN RIGHTS ORGANIZATION
              </small>
            </span>
          </Link>
          <nav
            aria-label="Main navigation"
            className="flex min-w-0 items-center gap-1 overflow-x-auto overscroll-x-contain max-md:order-3 max-md:w-full max-md:justify-start max-md:border-t max-md:border-brand-line max-md:pt-1.5"
          >
            {links.map(([label, href]) => {
              const isActive =
                href === "/"
                  ? pathname === "/"
                  : pathname === href || pathname.startsWith(href + "/");

              return (
                <Link
                  aria-current={isActive ? "page" : undefined}
                  className={`shrink-0 rounded-md px-3 py-2.5 text-xs font-semibold no-underline transition-colors max-[1350px]:px-2.5 max-[1050px]:px-[9px] max-[1050px]:text-[11px] max-md:px-2.75 max-md:py-2 ${
                    isActive
                      ? "bg-brand-navy text-white shadow-sm"
                      : "text-brand-ink hover:bg-brand-light"
                  }`}
                  key={href}
                  href={href}
                >
                  {label}
                </Link>
              );
            })}
          </nav>
          <Link
            className="header-donate inline-flex shrink-0 items-center gap-2 rounded-[7px] bg-brand-action px-5 py-3.25 text-sm font-semibold text-white no-underline transition-colors hover:bg-brand-ink focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brand-orange max-md:px-3.75 max-md:py-2.5 max-md:text-xs"
            href="/#donate"
          >
            Donate
            <span aria-hidden="true">↗</span>
          </Link>
        </div>
      </header>
    </>
  );
}
