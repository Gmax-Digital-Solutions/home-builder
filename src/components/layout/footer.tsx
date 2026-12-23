import Link from "next/link";
import { isDemo } from "@/config/env";
import { emailHref, phoneHref, site } from "@/config/site";
import { CompanyCity, CompanyName, DemoNote } from "@/components/demo/company";

export function Footer() {
  const links = [...site.nav, ...site.moreNav, { label: "Privacy", href: "/privacy" }];
  const link = "underline underline-offset-3 hover:text-sky";
  return (
    <footer className="bg-ink px-gutter pt-[clamp(56px,6vw,88px)] pb-24 text-white">
      <div className="grid grid-cols-[repeat(auto-fit,minmax(min(100%,230px),1fr))] gap-x-12 gap-y-8">
        <p className="font-serif text-mark leading-[1.3]">
          <CompanyName />
        </p>
        <nav aria-label="Footer" className="-mt-2 flex flex-col items-start">
          {links.map((l) => (
            <Link key={l.href} href={l.href} className="py-2 hover:text-sky">
              {l.label}
            </Link>
          ))}
        </nav>
        <address className="not-italic">
          {site.contact.street}
          <br />
          <CompanyCity />
          <br />
          <a href={emailHref} className={link}>
            {site.contact.email}
          </a>
          <br />
          <a href={phoneHref} className={link}>
            {site.contact.phone}
          </a>
        </address>
        <p>
          Florida contractor license {site.license}
          <br />
          <a href={site.licenseLookup} className={link}>
            Check any builder’s license
          </a>
        </p>
      </div>
      <p className="mt-14 max-w-[52em] text-fine text-sky">
        {isDemo ? <DemoNote /> : `© ${new Date().getFullYear()} ${site.name}`}
      </p>
    </footer>
  );
}
