import type { ImageKey } from "@/config/images";
import { Photo } from "./photo";
import { VisitLink } from "./visit-link";

const tones = { primer: "bg-primer", ink: "bg-ink text-white", white: "bg-white" };

type Props = {
  image: ImageKey;
  /** Which side the photo is on, on a wide screen. */
  photo?: "left" | "right";
  photoHeight: string;
  tone?: keyof typeof tones;
  /** Spacing inside the text half. */
  className?: string;
  children: React.ReactNode;
};

/** A photo on one half and words on the other. They stack on a phone. */
export function Split({
  image,
  photo = "right",
  photoHeight,
  tone = "primer",
  className = "",
  children,
}: Props) {
  const picture = (
    <Photo
      image={image}
      sizes="(min-width: 900px) 56vw, 100vw"
      className={`min-w-0 flex-[1.25_1_460px] ${photoHeight}`}
    />
  );
  return (
    <section className={`flex flex-wrap items-stretch ${tones[tone]}`}>
      {photo === "left" && picture}
      <div className={`flex min-w-0 flex-[1_1_340px] flex-col px-gutter ${className}`}>
        {children}
      </div>
      {photo === "right" && picture}
    </section>
  );
}

/** The last section of most pages. */
export function Closing({
  headline,
  text,
  image,
}: {
  headline: string;
  text: string;
  image: ImageKey;
}) {
  return (
    <div className="mt-far">
      <Split
        image={image}
        photoHeight="min-h-[clamp(320px,40vw,600px)]"
        className="items-start justify-center gap-6.5 py-[clamp(64px,7vw,104px)]"
      >
        <h2 data-m="fade" className="text-section">
          {headline}
        </h2>
        <p className="max-w-[26em]">{text}</p>
        <VisitLink />
      </Split>
    </div>
  );
}
