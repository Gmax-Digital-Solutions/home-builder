import type { Metadata } from "next";
import { build, kinds } from "@/content/build";
import { PageIntro } from "@/components/ui/page-intro";
import { Photo } from "@/components/ui/photo";
import { Closing } from "@/components/ui/split";

export const metadata: Metadata = { title: "What we build", description: build.intro };

function List({ title, items }: { title: string; items: string[] }) {
  return (
    <div>
      <h3 className="mb-2.5 text-title">{title}</h3>
      <ul>
        {items.map((item) => (
          <li key={item} className="border-t border-rule py-[11px]">
            {item}
          </li>
        ))}
      </ul>
    </div>
  );
}

export default function BuildPage() {
  return (
    <>
      <PageIntro className="max-w-[8em] text-page" aside={build.intro}>
        {build.headline}
      </PageIntro>
      {kinds.map((k, i) => (
        <section
          key={k.id}
          id={k.id}
          className={`scroll-mt-10 ${i ? "mt-far" : "mt-[clamp(48px,6vw,96px)]"}`}
        >
          <div className="flex flex-wrap items-end justify-between gap-x-12 gap-y-5 px-gutter pb-near">
            <h2
              data-m="fade"
              className="max-w-[9em] text-[clamp(44px,7vw,104px)] leading-[1.08] tracking-[-0.045em]"
            >
              {k.name}
            </h2>
            <p className="flex-[0_1_380px] pb-2.5">{k.lead}</p>
          </div>
          <div className="flex flex-wrap gap-[clamp(8px,0.8vw,12px)]">
            <Photo
              image={k.image}
              sizes="(min-width: 900px) 66vw, 100vw"
              className="h-[clamp(320px,42vw,640px)] min-w-0 flex-[1.9_1_520px]"
            />
            <Photo
              image={k.second}
              sizes="(min-width: 900px) 34vw, 100vw"
              className="h-[clamp(320px,42vw,640px)] min-w-0 flex-[1_1_300px]"
            />
          </div>
          <div className="grid grid-cols-[repeat(auto-fit,minmax(min(100%,270px),1fr))] gap-x-[clamp(32px,4vw,64px)] gap-y-9 px-gutter pt-near">
            <div>
              <h3 className="mb-2.5 text-title">{k.price}</h3>
              <p className="max-w-[24em] text-slate">{k.priceNote}</p>
            </div>
            <List title="In the price" items={k.included} />
            <List title="Not in the price" items={k.notIncluded} />
          </div>
        </section>
      ))}
      <Closing {...build.closing} />
    </>
  );
}
