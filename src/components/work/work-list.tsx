"use client";

import { useState } from "react";
import Link from "next/link";
import { projects, work } from "@/content/work";
import { useSwap } from "@/components/motion/use-swap";
import { Photo } from "@/components/ui/photo";
import { Weeks } from "./weeks";

const sizes = {
  medium: { box: "flex-[1_1_min(100%,380px)]", photo: "h-[clamp(280px,35vw,500px)]" },
  large: { box: "flex-[1.45_1_min(100%,540px)]", photo: "h-[clamp(280px,35vw,500px)]" },
  full: { box: "flex-[1_1_100%]", photo: "h-[clamp(280px,46vw,680px)]" },
};

export function WorkList() {
  const [show, setShow] = useState<(typeof work.filters)[number]["id"]>("all");
  const list = useSwap<HTMLDivElement>(show);

  return (
    <section className="px-gutter pt-2">
      <div role="group" aria-label="Show" className="flex flex-wrap gap-x-7 gap-y-1">
        {work.filters.map((f) => (
          <button
            key={f.id}
            type="button"
            aria-pressed={f.id === show}
            onClick={() => setShow(f.id)}
            className="tab text-slate hover:text-ink aria-pressed:text-ink"
          >
            {f.label}
          </button>
        ))}
      </div>
      <div
        ref={list}
        className="mt-near flex flex-wrap gap-x-[clamp(28px,3.6vw,52px)] gap-y-[clamp(56px,6vw,88px)]"
      >
        {projects
          .filter((p) => show === "all" || p.kind === show)
          .map((p) => (
            <article key={p.slug} className={`min-w-0 ${sizes[p.size].box}`}>
              <Link href={`/work/${p.slug}`} className="block hover:text-night">
                <Photo
                  image={p.image}
                  sizes={p.size === "full" ? "100vw" : "(min-width: 1000px) 56vw, 100vw"}
                  className={sizes[p.size].photo}
                />
                <h2 className="mt-5.5 mb-1 text-sub">{p.name}</h2>
              </Link>
              <p className="mb-5.5 text-slate">{p.what}</p>
              <Weeks said={p.said} took={p.took} />
              <p className="mt-3.5 max-w-[34em]">{p.why}</p>
            </article>
          ))}
      </div>
    </section>
  );
}
