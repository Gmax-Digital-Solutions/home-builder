import type { Metadata } from "next";
import Image from "next/image";
import { images } from "@/config/images";
import { howItGoes } from "@/content/process";
import { Plumb } from "@/components/motion/plumb";
import { PageIntro } from "@/components/ui/page-intro";
import { Photo } from "@/components/ui/photo";
import { Closing } from "@/components/ui/split";

const { headline, intro, steps, friday, questionsTitle, questions, closing } = howItGoes;

export const metadata: Metadata = { title: "How it goes", description: intro };

export default function ProcessPage() {
  return (
    <>
      <PageIntro className="max-w-[8.4em] text-page-long" aside={intro}>
        {headline}
      </PageIntro>

      <section className="px-gutter pt-[clamp(40px,4vw,64px)]">
        <div className="relative">
          <Plumb />
          <ol>
            {steps.map((s) => (
              <li
                key={s.name}
                className="relative pb-[clamp(64px,7vw,104px)] pl-[clamp(36px,6vw,88px)]"
              >
                <span
                  aria-hidden="true"
                  className="absolute top-5.5 left-0 h-0.5 w-[clamp(20px,3.6vw,52px)] bg-ink"
                />
                <div className="flex flex-wrap gap-x-[clamp(32px,5vw,72px)] gap-y-7">
                  <div className="min-w-0 flex-[1_1_320px]">
                    <p className="mb-1 text-slate">{s.when}</p>
                    <h2 data-m="fade" className="max-w-[10em] text-sub">
                      {s.name}
                    </h2>
                    <p className="mt-4.5 max-w-[28em]">{s.text}</p>
                    <p className="mt-4 max-w-[28em] text-slate">{s.hear}</p>
                  </div>
                  {s.image && (
                    <Photo
                      image={s.image}
                      sizes="(min-width: 900px) 48vw, 90vw"
                      className="h-[clamp(260px,30vw,440px)] min-w-0 flex-[1.15_1_420px]"
                    />
                  )}
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="flex flex-wrap items-start gap-x-column gap-y-12 bg-ink px-gutter py-band text-white">
        <div className="flex-[1_1_320px]">
          <h2 data-m="fade" className="text-section">
            {friday.headline}
          </h2>
          <p className="mt-5.5 max-w-[26em] text-sky">{friday.text}</p>
        </div>
        <div
          data-m="fade"
          className="min-w-0 flex-[1.3_1_440px] bg-white p-[clamp(24px,3vw,44px)] text-ink"
        >
          <p className="mb-1 font-semibold">{friday.week}</p>
          <p className="text-slate">{friday.sent}</p>
          <div className="my-5.5 flex flex-col gap-3.5">
            {friday.lines.map((l) => (
              <p key={l}>{l}</p>
            ))}
          </div>
          <div className="grid grid-cols-2 gap-2">
            {friday.photos.map((key) => (
              <div key={key} className="relative aspect-4/3">
                <Image
                  src={images[key].src}
                  alt={images[key].alt}
                  fill
                  sizes="(min-width: 900px) 25vw, 50vw"
                  className="object-cover"
                />
              </div>
            ))}
          </div>
          <dl className="mt-5.5 flex flex-wrap gap-x-8 gap-y-1.5 border-t-2 border-ink pt-4.5">
            {friday.facts.map((f) => (
              <div key={f.label} className="flex gap-1.5">
                <dt className="text-slate">{f.label}</dt>
                <dd className="font-semibold">{f.value}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <section className="flex flex-wrap gap-x-column gap-y-9 px-gutter pt-far">
        <h2 data-m="fade" className="flex-[1_1_280px] text-sub">
          {questionsTitle}
        </h2>
        <div className="min-w-0 flex-[2_1_520px] border-b-2 border-ink">
          {questions.map(({ q, a }) => (
            <details key={q} className="group border-t-2 border-ink">
              <summary className="flex list-none items-center justify-between gap-6 py-5.5 hover:text-night">
                <h3 className="text-[clamp(22px,2vw,27px)] leading-[1.25] font-normal tracking-[-0.03em]">
                  {q}
                </h3>
                <svg
                  width="20"
                  height="20"
                  viewBox="0 0 20 20"
                  aria-hidden="true"
                  className="shrink-0 transition-transform duration-400 ease-calm group-open:rotate-45 motion-reduce:transition-none"
                >
                  <path d="M10 1v18M1 10h18" stroke="currentColor" strokeWidth="2" />
                </svg>
              </summary>
              <p className="max-w-[36em] pb-7 text-slate">{a}</p>
            </details>
          ))}
        </div>
      </section>

      <Closing {...closing} />
    </>
  );
}
