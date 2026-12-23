"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { site, visitHref } from "@/config/site";
import { CompanyName } from "@/components/demo/company";
import { Menu } from "./menu";

export function Header() {
  const pathname = usePathname();
  return (
    <header className="flex items-center justify-between gap-6 px-gutter py-5">
      <Link href="/" className="line-clamp-2 min-w-0 py-1.5 font-serif text-mark leading-[1.2]">
        <CompanyName />
      </Link>
      <nav
        aria-label="Main"
        className="flex shrink-0 items-center gap-[clamp(20px,2.6vw,36px)] text-small font-medium max-nav:hidden"
      >
        {site.nav.map((l) => (
          <Link
            key={l.href}
            href={l.href}
            aria-current={
              pathname === l.href ? "page" : pathname.startsWith(`${l.href}/`) ? "true" : undefined
            }
            className="py-2.5 decoration-2 underline-offset-8 hover:text-night aria-[current]:underline"
          >
            {l.label}
          </Link>
        ))}
        <Link href={visitHref} className="press px-5.5 py-3">
          {site.visitLabel}
        </Link>
      </nav>
      <Menu />
    </header>
  );
}
