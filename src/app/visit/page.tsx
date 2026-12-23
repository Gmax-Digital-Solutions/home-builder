import type { Metadata } from "next";
import { isDemo } from "@/config/env";
import { home } from "@/content/home";
import { visit } from "@/content/visit";
import { PageIntro } from "@/components/ui/page-intro";
import { Split } from "@/components/ui/split";
import { VisitForm } from "@/components/visit/visit-form";

export const metadata: Metadata = {
  title: "Plan a site visit",
  description: home.visit.text,
};

export default function VisitPage() {
  const { headline, hour, bring } = visit;
  return (
    <>
      <PageIntro>{headline}</PageIntro>
      <section className="px-gutter pt-[clamp(24px,3vw,44px)]">
        <VisitForm isDemo={isDemo} />
      </section>

      <div className="mt-far">
        <Split
          image={hour.image}
          photo="left"
          photoHeight="min-h-[clamp(320px,46vw,700px)]"
          className="justify-center gap-7.5 py-[clamp(56px,6vw,96px)]"
        >
          <h2 data-m="fade" className="max-w-[9em] text-sub">
            {hour.headline}
          </h2>
          {hour.items.map((item) => (
            <div key={item.title}>
              <h3 className="mb-1 text-title">{item.title}</h3>
              <p className="max-w-[34em] text-slate">{item.text}</p>
            </div>
          ))}
        </Split>
      </div>

      <section className="flex flex-wrap justify-between gap-x-15 gap-y-6 px-gutter py-far">
        <h2 data-m="fade" className="max-w-[9em] text-sub">
          {bring.headline}
        </h2>
        <ul className="max-w-[640px] flex-[1_1_440px] border-b-2 border-ink">
          {bring.items.map((item) => (
            <li key={item} className="border-t-2 border-ink py-4">
              {item}
            </li>
          ))}
        </ul>
      </section>
    </>
  );
}
