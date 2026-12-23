import type { Metadata } from "next";
import { work } from "@/content/work";
import { Closing } from "@/components/ui/split";
import { PageIntro } from "@/components/ui/page-intro";
import { WorkList } from "@/components/work/work-list";

export const metadata: Metadata = { title: "Our work", description: work.intro };

export default function WorkPage() {
  return (
    <>
      <PageIntro className="max-w-[7.4em] text-page" aside={work.intro}>
        {work.headline}
      </PageIntro>
      <WorkList />
      <Closing {...work.closing} />
    </>
  );
}
