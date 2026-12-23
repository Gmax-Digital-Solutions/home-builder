import Link from "next/link";
import { kinds } from "@/content/build";
import { home } from "@/content/home";
import { projects } from "@/content/work";
import { phoneHref, site, visitHref } from "@/config/site";
import { CompanyArea } from "@/components/demo/company";
import { YearLine } from "@/components/home/year-line";
import { Snap } from "@/components/motion/snap";
import { Photo } from "@/components/ui/photo";
import { Split } from "@/components/ui/split";
import { VisitLink } from "@/components/ui/visit-link";

/** "What moves the number": the bigger the effect on the price, the bigger the type. */
const weights = [
  "text-[clamp(46px,7.4vw,110px)] leading-[1.02]",
  "text-[clamp(36px,5.2vw,78px)]",
  "text-[clamp(29px,3.8vw,56px)]",
  "text-[clamp(24px,2.7vw,40px)]",
  "text-[clamp(20px,1.9vw,28px)] tracking-[-0.03em]",
  "text-[18px] font-normal tracking-[-0.02em]",
];

export default function HomePage() {
  const { hero, worry, questions, walls, work, starts, price, visit } = home;
  const [featured] = projects;
  const inside = featured.views?.items[1];

  return (
    <>
      <section className="pt-near">
        <div className="flex flex-wrap items-end justify-between gap-x-10 gap-y-7 px-gutter">
          <h1 data-m="fade" className="max-w-[8.1em] text-page">
            {hero.headline}
          </h1>
          <div data-m="fade" data-d="140" className="max-w-[300px] flex-[1_1_220px] pb-3.5">
            <p className="mb-5.5">
              {hero.before} <CompanyArea />
              {hero.after}
            </p>
            <Link href={visitHref} className="press px-6.5 py-[15px]">
              {site.visitLabel}
            </Link>
          </div>
        </div>
        <Snap />
        <Photo image={hero.image} first className="h-[clamp(440px,54vw,860px)]" />
      </section>

      <div className="pt-[clamp(72px,9vw,130px)]">
        <Split
          image={worry.image}
          photo="left"
          photoHeight="min-h-[clamp(340px,46vw,680px)]"
          className="justify-between gap-12 py-[clamp(40px,5vw,72px)]"
        >
          <h2 data-m="fade" className="text-sub leading-[1.14]">
            {worry.headline}
          </h2>
          <p className="max-w-[30em]">{worry.text}</p>
        </Split>
      </div>

      <section className="grid grid-cols-[repeat(auto-fit,minmax(min(100%,290px),1fr))] gap-x-[clamp(32px,5vw,80px)] gap-y-12 px-gutter pt-band">
        {questions.map((q, i) => (
          <div key={q.title} data-m="fade" data-d={i * 90}>
            <h3 className="mb-3.5 text-title">{q.title}</h3>
            <p className="text-slate">{q.text}</p>
          </div>
        ))}
      </section>

      <YearLine />

      <section>
        <div className="relative">
          <Photo image={walls.image} className="h-[clamp(520px,62vw,960px)]" />
          <div className="absolute bottom-0 left-0 w-[min(100%,720px)] bg-white px-gutter pt-[clamp(32px,4.4vw,60px)]">
            <h2 data-m="fade" className="text-section">
              {walls.headline}
            </h2>
          </div>
        </div>
        <p className="max-w-[calc(32em+2*var(--spacing-gutter))] px-gutter pt-6 text-slate">
          {walls.text}
        </p>
      </section>

      <section className="pt-[clamp(96px,12vw,176px)]">
        <div className="flex flex-wrap items-end justify-between gap-x-12 gap-y-5 px-gutter pb-near">
          <h2 data-m="fade" className="max-w-[9em] text-big">
            We said {featured.said} weeks. It took {featured.took}.
          </h2>
          <p className="flex-[0_1_380px] pb-2.5">
            {work.text}{" "}
            <Link href="/work" className="font-semibold link">
              {work.link}
            </Link>
          </p>
        </div>
        <Link
          href={`/work/${featured.slug}`}
          aria-label={featured.name}
          className="flex flex-wrap gap-[clamp(8px,0.8vw,12px)]"
        >
          <Photo
            image={featured.image}
            sizes="(min-width: 900px) 66vw, 100vw"
            className="h-[clamp(320px,46vw,700px)] min-w-0 flex-[1.9_1_520px]"
          />
          {inside && (
            <Photo
              image={inside.image}
              sizes="(min-width: 900px) 34vw, 100vw"
              className="h-[clamp(320px,46vw,700px)] min-w-0 flex-[1_1_300px]"
            />
          )}
        </Link>
      </section>

      <section className="px-gutter pt-[clamp(96px,12vw,176px)]">
        <h2 className="mb-near text-title">{starts.headline}</h2>
        {kinds.map((k) => (
          <Link
            key={k.id}
            href={`/build#${k.id}`}
            className="flex flex-wrap items-center justify-between gap-x-12 gap-y-4.5 border-t-2 border-ink py-6 slide"
          >
            <span className="min-w-0 flex-[1_1_420px]">
              <span className="block text-start font-serif font-light">{k.name}</span>
              <span className="mt-3 block max-w-[30em] text-slate">{k.short}</span>
            </span>
            <Photo
              image={k.image}
              sizes="(min-width: 860px) 400px, 100vw"
              className="h-[250px] max-w-full flex-[0_1_400px] max-nav:flex-[1_1_100%]"
            />
          </Link>
        ))}
      </section>

      <section className="mt-[clamp(72px,9vw,130px)] flex flex-wrap gap-x-column gap-y-12 bg-primer px-gutter py-[clamp(80px,9vw,136px)]">
        <div className="flex-[1_1_300px]">
          <h2 className="mb-4.5 text-title">{price.title}</h2>
          <p className="max-w-[24em] text-slate">{price.text}</p>
        </div>
        <ol className="flex min-w-0 flex-[2.4_1_520px] flex-col gap-3.5 font-serif leading-[1.12] font-light tracking-[-0.045em]">
          {price.items.map((item, i) => (
            <li key={item} data-m="fade" className={weights[i] ?? weights.at(-1)}>
              {item}
            </li>
          ))}
        </ol>
      </section>

      <Split
        image={visit.image}
        tone="white"
        photoHeight="min-h-[clamp(340px,50vw,740px)]"
        className="items-start justify-center gap-7 py-band"
      >
        <h2
          data-m="fade"
          className="text-[clamp(40px,5.2vw,76px)] leading-[1.04] tracking-[-0.05em]"
        >
          {visit.headline}
        </h2>
        <p className="max-w-[28em] text-[clamp(18px,1.5vw,21px)]">{visit.text}</p>
        <VisitLink />
        <p className="text-slate">
          Or call{" "}
          <a href={phoneHref} className="font-semibold link text-ink">
            {site.contact.phone}
          </a>
          . {visit.phone}
        </p>
      </Split>
    </>
  );
}
