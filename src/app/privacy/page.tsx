import type { Metadata } from "next";
import { isDemo } from "@/config/env";
import { privacy } from "@/content/privacy";
import { PageIntro } from "@/components/ui/page-intro";

export const metadata: Metadata = {
  title: "Privacy",
  description: privacy.sections[0].text,
};

export default function PrivacyPage() {
  const sections = isDemo ? [...privacy.sections, privacy.demoNote] : privacy.sections;
  return (
    <>
      <PageIntro className="max-w-[10em] text-page-small">{privacy.headline}</PageIntro>
      <section className="flex flex-col gap-10 px-gutter pt-[clamp(24px,3vw,44px)] pb-far">
        {sections.map((s) => (
          <div key={s.title}>
            <h2 className="mb-2.5 text-title">{s.title}</h2>
            <p className="max-w-[38em] text-slate">{s.text}</p>
          </div>
        ))}
      </section>
    </>
  );
}
