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
      <header className="site-header sticky top-0 z-50 border-b border-[#273866]/10 bg-[#f6f7fb]/90 text-[#1b2850] shadow-[0_8px_24px_rgba(27,40,80,0.07)] backdrop-blur-xl bg-[#fffdf9f5]! [border-top:4px_solid_var(--navy)]! shadow-none! [&_>_div]:max-w-400! [&_>_div]:gap-6! [&_nav]:border-0! [&_nav]:rounded-[0]! [&_nav]:bg-transparent! [&_nav]:shadow-none! [&_nav]:p-0! [&_nav_a]:p-[10px_12px]! [&_nav_a]:rounded-[6px]! [&_nav_a]:text-[12px]! [&_.header-donate]:rounded-[7px]! [&_.header-donate]:[background:var(--orange-dark)]! [&_.header-donate]:p-[13px_20px]! [&_.header-donate:hover]:[background:var(--navy-dark)]! max-[1351px]:[&_>_div]:gap-4! max-[1351px]:[&_nav_a]:px-2.5! max-[1051px]:[&_nav_a]:px-[9px]! max-[1051px]:[&_nav_a]:text-[11px]! max-[768px]:[&_>_div]:py-2! max-[768px]:[&_>_div]:gap-[6px_16px]! max-[768px]:[&_.brand-lockup]:h-14.5! max-[768px]:[&_.brand-lockup_img]:h-14.5! max-[768px]:[&_nav]:[border-top:1px_solid_var(--line)]! max-[768px]:[&_nav]:pt-1.5! max-[768px]:[&_nav_a]:text-[11px]! max-[768px]:[&_nav_a]:p-[8px_11px]! max-[768px]:[&_.header-donate]:p-[10px_15px]! max-[768px]:[&_.header-donate]:text-[12px]!">
        <div className="mx-auto flex w-full max-w-[1420px] items-center justify-between gap-5 px-6 py-3 max-md:flex-wrap max-md:gap-x-4 max-md:gap-y-2 max-md:px-4">
          <Link
            href="/"
            className="brand-lockup flex h-[72px] shrink-0 items-center no-underline max-[420px]:h-[64px] gap-2.5!"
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
            <span className="brand-name text-[14px]! leading-[1.2]! font-[800]! tracking-[-0.03em]! whitespace-nowrap! [&_small]:block! [&_small]:mt-[5px]! [&_small]:text-[7px]! [&_small]:tracking-[0.09em]! [&_small]:font-[600]! max-[1351px]:hidden! max-[768px]:block! max-[768px]:text-[13px]! max-[381px]:text-[11px]! max-[381px]:[&_small]:text-[6px]!">
              PEOPLE&apos;S VOICE<small>HUMAN RIGHTS ORGANIZATION</small>
            </span>
          </Link>
          <nav
            aria-label="Main navigation"
            className="flex min-w-0 items-center gap-1 overflow-x-auto overscroll-x-contain rounded-full border border-[#273866]/10 bg-white p-1.5 shadow-[0_4px_16px_rgba(27,40,80,0.08)] max-md:order-3 max-md:w-full max-md:justify-start"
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
                      ? "bg-[#273866] text-white shadow-sm"
                      : "text-[#1b2850] hover:bg-[#e9edf6]"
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
            className="header-donate inline-flex shrink-0 items-center gap-2 rounded-full bg-[#273866] px-4 py-2.5 text-sm font-semibold text-white no-underline transition-colors hover:bg-[#1b2850] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#de511c] max-[420px]:px-3 max-[420px]:py-2 max-[420px]:text-xs"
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
