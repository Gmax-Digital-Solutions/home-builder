import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { images } from "@/config/images";
import {
  daysText,
  findProject,
  nextProject,
  priceText,
  projects,
  totals,
  work,
} from "@/content/work";
import { PageIntro } from "@/components/ui/page-intro";
import { Photo } from "@/components/ui/photo";
import { VisitLink } from "@/components/ui/visit-link";
import { Rooms } from "@/components/work/rooms";
import { Weeks } from "@/components/work/weeks";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;
export const generateStaticParams = () => projects.map(({ slug }) => ({ slug }));

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const project = findProject((await params).slug);
  if (!project) return {};
  return {
    title: project.name,
    description: project.intro,
    openGraph: { images: [images[project.image].src] },
  };
}

export default async function ProjectPage({ params }: Props) {
  const project = findProject((await params).slug);
  if (!project) notFound();
  const next = nextProject(project.slug);
  const total = totals(project.changes);
  const cell = "border-t-2 border-ink py-5 align-top text-[length:inherit]";
  const label = "pb-3.5 font-normal text-slate";

  return (
    <>
      <PageIntro
        className="max-w-[8em] text-page"
        aside={project.intro}
        above={
          <Link href="/work" className="mb-2 inline-block py-2.5 link">
            All our work
          </Link>
        }
      >
        {project.name}.
      </PageIntro>
      <Photo image={project.image} first className="h-[clamp(420px,56vw,880px)]" />

      <section className="flex flex-wrap gap-x-[clamp(40px,7vw,110px)] gap-y-10 px-gutter pt-[clamp(80px,9vw,136px)]">
        <h2 data-m="fade" className="flex-[1.5_1_440px] text-section">
          {project.headline}
        </h2>
        <div className="flex flex-[1_1_300px] flex-col gap-4.5 text-slate">
          {project.story.map((p) => (
            <p key={p} className="max-w-[34em]">
              {p}
            </p>
          ))}
        </div>
      </section>

      {project.views && <Rooms {...project.views} />}

      <section className="flex flex-wrap gap-x-column gap-y-10 px-gutter pt-far">
        <div className="flex-[1_1_300px]">
          <h2 data-m="fade" className="mb-4.5 max-w-[10em] text-sub">
            {work.changesTitle}
          </h2>
          <p className="max-w-[24em] text-slate">{work.changesText}</p>
        </div>
        <div className="min-w-0 flex-[2_1_520px]">
          <table className="w-full table-fixed text-left max-sm:text-fine">
            <thead>
              <tr>
                <th scope="col" className={`w-[56%] ${label}`}>
                  The change
                </th>
                <th scope="col" className={`w-[26%] text-right ${label}`}>
                  Price
                </th>
                <th scope="col" className={`text-right ${label}`}>
                  Days
                </th>
              </tr>
            </thead>
            <tbody>
              {project.changes.map((c) => (
                <tr key={c.what}>
                  <th scope="row" className={`pr-4 font-normal ${cell}`}>
                    {c.what}
                  </th>
                  <td className={`text-right ${cell}`}>{priceText(c.price, c.wePaid)}</td>
                  <td className={`text-right ${cell}`}>{daysText(c.days)}</td>
                </tr>
              ))}
            </tbody>
            <tfoot className="font-semibold">
              <tr>
                <th scope="row" className={`pr-4 ${cell}`}>
                  Total
                </th>
                <td className={`text-right ${cell}`}>{priceText(total.price)}</td>
                <td className={`text-right ${cell}`}>{daysText(total.days)}</td>
              </tr>
            </tfoot>
          </table>
          <div className="mt-10">
            <Weeks said={project.said} took={project.took} />
          </div>
        </div>
      </section>

      <Link href={`/work/${next.slug}`} className="group relative mt-far block hover:text-night">
        <Photo image={next.image} className="h-[clamp(340px,44vw,680px)]" />
        <div className="absolute bottom-0 left-0 bg-white pt-[clamp(24px,3vw,40px)] pr-[clamp(28px,4.4vw,60px)] pl-gutter">
          <p className="text-slate">{next.kind === "room" ? "Next room" : "Next house"}</p>
          <h2 className="mt-1 text-[clamp(34px,5vw,74px)] leading-[1.05] tracking-[-0.05em]">
            {next.name}
          </h2>
        </div>
      </Link>
      <section className="px-gutter pt-10 pb-[clamp(80px,9vw,136px)]">
        <VisitLink />
      </section>
    </>
  );
}
