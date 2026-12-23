"use client";

import { useRef, useState } from "react";
import Link from "next/link";
import { site, visitHref } from "@/config/site";
import { CompanyName } from "@/components/demo/company";
import { useSwap } from "@/components/motion/use-swap";

/** The full-screen menu on phones and small tablets. */
export function Menu() {
  const dialog = useRef<HTMLDialogElement>(null);
  const [open, setOpen] = useState(false);
  const links = useSwap<HTMLElement>(open);
  const close = () => dialog.current?.close();
  const button = "min-h-12 text-small font-medium";

  return (
    <div className="shrink-0 nav:hidden">
      <button
        type="button"
        aria-haspopup="dialog"
        aria-expanded={open}
        onClick={() => {
          dialog.current?.showModal();
          setOpen(true);
        }}
        className={button}
      >
        Menu
      </button>
      <dialog
        ref={dialog}
        aria-label="Menu"
        data-lenis-prevent=""
        onClose={() => setOpen(false)}
        className="menu m-0 h-dvh w-screen overflow-y-auto bg-ink px-gutter pt-5 pb-12 text-white"
      >
        <div className="flex items-center justify-between gap-6">
          <span className="min-w-0 truncate font-serif text-mark">
            <CompanyName />
          </span>
          <button type="button" onClick={close} className={button}>
            Close
          </button>
        </div>
        <nav
          ref={links}
          aria-label="Menu"
          className="mt-[min(48px,5vh)] flex flex-col font-serif text-[38px] leading-[1.2] font-light tracking-[-0.03em]"
        >
          {[{ label: "Home", href: "/" }, ...site.nav, ...site.moreNav].map((l) => (
            <Link key={l.href} href={l.href} onClick={close} className="py-[13px]">
              {l.label}
            </Link>
          ))}
          <Link href={visitHref} onClick={close} className="py-[13px] text-pine">
            {site.visitLabel}
          </Link>
        </nav>
      </dialog>
    </div>
  );
}
