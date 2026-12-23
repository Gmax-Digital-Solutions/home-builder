"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { images } from "@/config/images";
import type { Project } from "@/content/work";

const calm = "cubic-bezier(.2,.8,.2,1)";

/** Photos people can switch between. The next one wipes in over the last. */
export function Rooms({ label, items }: NonNullable<Project["views"]>) {
  const [{ at, before }, setView] = useState({ at: 0, before: 0 });
  const stage = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (at === before || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const top = stage.current?.children[at];
    top?.animate(
      [
        { clipPath: at > before ? "inset(0 0 0 100%)" : "inset(0 100% 0 0)" },
        { clipPath: "inset(0)" },
      ],
      { duration: 900, easing: calm },
    );
    top?.querySelector("img")?.animate([{ transform: "scale(1.1)" }, { transform: "scale(1)" }], {
      duration: 1600,
      easing: calm,
    });
  }, [at, before]);

  return (
    <section aria-label={label} className="mt-[clamp(80px,9vw,136px)]">
      <div
        ref={stage}
        className="relative isolate h-[clamp(380px,56vw,860px)] overflow-hidden bg-primer"
      >
        {items.map(({ image, name }, i) => (
          <div
            key={name}
            aria-hidden={i !== at}
            className="absolute inset-0 overflow-hidden"
            style={{ zIndex: i === at ? 2 : i === before ? 1 : 0 }}
          >
            <Image
              src={images[image].src}
              alt={images[image].alt}
              fill
              sizes="100vw"
              className="object-cover"
              style={{ objectPosition: images[image].focus }}
            />
          </div>
        ))}
      </div>
      <div className="flex flex-wrap justify-between gap-x-12 gap-y-4 px-gutter pt-5.5">
        <div
          role="group"
          aria-label={label}
          className="flex flex-wrap items-start gap-x-[clamp(20px,2.6vw,38px)]"
        >
          {items.map(({ name }, i) => (
            <button
              key={name}
              type="button"
              aria-pressed={i === at}
              onClick={() => i !== at && setView({ at: i, before: at })}
              className="tab font-serif text-[clamp(27px,3.2vw,46px)] leading-[1.2] font-light tracking-[-0.045em] text-idle hover:text-ink aria-pressed:text-ink"
            >
              {name}
            </button>
          ))}
        </div>
        <p aria-live="polite" className="min-h-[84px] flex-[0_1_360px] text-slate">
          {items[at].note}
        </p>
      </div>
    </section>
  );
}
