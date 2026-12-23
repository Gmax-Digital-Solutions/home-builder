import type { Metadata } from "next";
import { after } from "@/content/after";
import { emailHref, phoneHref, site } from "@/config/site";
import { Checklist } from "@/components/after/checklist";
import { PageIntro } from "@/components/ui/page-intro";
import { Photo } from "@/components/ui/photo";

export const metadata: Metadata = { title: "After the keys", description: after.intro };

export default function AfterPage() {
  const { headline, intro, image, coverTitle, cover, folder, storms, help } = after;
  return (
    <>
      <PageIntro className="max-w-[9em] text-page" aside={intro}>
        {headline}
      </PageIntro>
      <Photo image={image} first className="h-[clamp(420px,56vw,880px)]" />

      <section className="bg-ink px-gutter py-band text-white">
        <h2 data-m="fade" className="text-section">
          {coverTitle}
        </h2>
        <div className="mt-[clamp(36px,4vw,60px)] grid grid-cols-[repeat(auto-fit,minmax(min(100%,280px),1fr))] gap-x-[clamp(32px,5vw,80px)] gap-y-10">
          {cover.map((c) => (
            <div key={c.time} className="border-t-2 border-white pt-4.5">
              <h3 className="mb-2.5 text-[clamp(40px,5vw,74px)] leading-none tracking-[-0.05em]">
                {c.time}
              </h3>
              <p className="mb-1.5">{c.what}</p>
              <p className="text-sky">{c.text}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="flex flex-wrap items-start gap-x-column gap-y-10 px-gutter pt-far">
        <div className="flex-[1_1_320px]">
          <h2 data-m="fade" className="mb-5 text-section">
            {folder.headline}
          </h2>
          <p className="max-w-[26em] text-slate">{folder.text}</p>
        </div>
        <ul className="flex-[1.4_1_440px]">
          {folder.items.map((item) => (
            <li key={item.title} className="border-t-2 border-ink pt-4.5 pb-6">
              <h3 className="mb-0.5 text-title">{item.title}</h3>
              <p className="max-w-[34em] text-slate">{item.text}</p>
            </li>
          ))}
        </ul>
      </section>

      <section className="mt-far">
        <Photo image={storms.image} className="h-[clamp(300px,38vw,600px)]" />
        <Checklist {...storms} />
      </section>

      <section className="px-gutter py-far">
        <div className="flex flex-wrap items-end justify-between gap-x-15 gap-y-7 border-t-2 border-ink pt-9">
          <h2 data-m="fade" className="max-w-[9em] text-section">
            {help.headline}
          </h2>
          <div className="flex-[0_1_420px]">
            <p>
              Call{" "}
              <a href={phoneHref} className="font-semibold link">
                {site.contact.phone}
              </a>{" "}
              or send a photo to{" "}
              <a href={emailHref} className="link">
                {site.contact.email}
              </a>
              . {help.reply}
            </p>
            <p className="mt-3.5 text-slate">{help.urgent}</p>
          </div>
        </div>
      </section>
    </>
  );
}
