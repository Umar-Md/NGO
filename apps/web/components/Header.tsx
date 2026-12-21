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
      <header className="sticky top-0 z-50 border-b border-[#14562B]/10 bg-[#F7F5EC]/90 text-[#183629] shadow-[0_8px_24px_rgba(15,62,32,0.07)] backdrop-blur-xl">
        <div className="mx-auto flex w-full max-w-[1420px] items-center justify-between gap-5 px-6 py-3 max-md:flex-wrap max-md:gap-x-4 max-md:gap-y-2 max-md:px-4">
          <Link
            href="/"
            className="flex h-[72px] shrink-0 items-center no-underline max-[420px]:h-[64px]"
            aria-label="People's Voice Human Rights Organization - Home"
          >
            <Image
              src="/images/PVHRO-Logo.png"
              alt="People's Voice Human Rights Organization"
              width={72}
              height={72}
              priority
              unoptimized
              className="h-[72px] w-auto object-contain max-[420px]:h-[64px]"
            />
          </Link>
          <nav
            aria-label="Main navigation"
            className="flex min-w-0 items-center gap-1 overflow-x-auto overscroll-x-contain rounded-full border border-[#14562B]/10 bg-white p-1.5 shadow-[0_4px_16px_rgba(15,62,32,0.08)] max-md:order-3 max-md:w-full max-md:justify-start"
          >
            {links.map(([label, href]) => {
              const isActive =
                href === "/"
                  ? pathname === "/"
                  : pathname === href || pathname.startsWith(href + "/");

              return (
                <Link
                  aria-current={isActive ? "page" : undefined}
                  className={`shrink-0 rounded-full px-4 py-2.5 text-sm font-semibold no-underline transition-colors max-[420px]:px-3 max-[420px]:py-2 max-[420px]:text-xs ${
                    isActive
                      ? "bg-[#14562B] text-white shadow-sm"
                      : "text-[#183629] hover:bg-[#E8EFE2]"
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
            className="inline-flex shrink-0 items-center gap-2 rounded-full bg-[#14562B] px-4 py-2.5 text-sm font-semibold text-white no-underline transition-colors hover:bg-[#0F3E20] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#C9A227] max-[420px]:px-3 max-[420px]:py-2 max-[420px]:text-xs"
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
