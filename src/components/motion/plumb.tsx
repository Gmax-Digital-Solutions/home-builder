"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

/** The upright line beside the steps. It is drawn as the page is read. */
export function Plumb() {
  const line = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const media = gsap.matchMedia();
    media.add("(prefers-reduced-motion: no-preference)", () => {
      gsap.fromTo(
        line.current,
        { scaleY: 0.02 },
        {
          scaleY: 1,
          ease: "none",
          scrollTrigger: {
            trigger: line.current!.parentElement,
            start: "top 62%",
            end: "bottom 62%",
            scrub: true,
          },
        },
      );
    });
    return () => media.revert();
  }, []);

  return (
    <div
      ref={line}
      aria-hidden="true"
      className="absolute inset-y-0 left-0 w-0.5 origin-top bg-ink"
    />
  );
}
