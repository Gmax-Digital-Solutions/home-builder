import type { Metadata } from "next";
import { about } from "@/content/about";
import { PageIntro } from "@/components/ui/page-intro";
import { Photo } from "@/components/ui/photo";
import { Closing, Split } from "@/components/ui/split";

export const metadata: Metadata = { title: "About", description: about.story[1] };

export default function AboutPage() {
  const { headline, image, statement, story, rolesTitle, roles, no, proof, closing } = about;
  return (
    <>
      <PageIntro>{headline}</PageIntro>
      <Photo image={image} first className="h-[clamp(420px,56vw,880px)]" />

      <section className="flex flex-wrap gap-x-[clamp(40px,7vw,110px)] gap-y-8 px-gutter pt-[clamp(80px,9vw,136px)]">
        <h2 data-m="fade" className="flex-[1.5_1_440px] text-section">
          {statement}
        </h2>
        <div className="flex flex-[1_1_300px] flex-col gap-4.5 text-slate">
          {story.map((p) => (
            <p key={p} className="max-w-[34em]">
              {p}
            </p>
          ))}
        </div>
      </section>

      <section className="px-gutter pt-far">
        <h2 className="mb-7 text-title">{rolesTitle}</h2>
        {roles.map((r) => (
          <div
            key={r.name}
            className="flex flex-wrap items-baseline justify-between gap-x-12 gap-y-1.5 border-t-2 border-ink pt-6 pb-8.5"
          >
            <h3 className="flex-[1_1_340px] text-section leading-[1.05] tracking-[-0.05em]">
              {r.name}
            </h3>
            <p className="flex-[0_1_440px] text-slate">{r.text}</p>
          </div>
        ))}
      </section>

      <div className="mt-far">
        <Split
          image={no.image}
          photo="left"
          tone="ink"
          photoHeight="min-h-[clamp(320px,46vw,700px)]"
          className="justify-center py-[clamp(56px,6vw,96px)]"
        >
          <h2 data-m="fade" className="text-sub">
            {no.headline}
          </h2>
          <ul className="mt-7">
            {no.items.map((item) => (
              <li key={item} className="border-t border-rule py-4">
                {item}
              </li>
            ))}
          </ul>
        </Split>
      </div>

      <section className="grid grid-cols-[repeat(auto-fit,minmax(min(100%,290px),1fr))] gap-x-[clamp(32px,5vw,80px)] gap-y-10 px-gutter pt-far">
        {proof.map((p) => (
          <div key={p.title}>
            <h3 className="mb-2.5 text-title">{p.title}</h3>
            <p className="text-slate">{p.text}</p>
          </div>
        ))}
      </section>

      <Closing {...closing} />
    </>
  );
}
