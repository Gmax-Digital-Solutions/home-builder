"use client";

import { useLayoutEffect } from "react";
import { usePathname } from "next/navigation";
import gsap from "gsap";
import { CustomEase } from "gsap/CustomEase";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger, CustomEase);
CustomEase.create("calm", ".2,.8,.2,1");

/**
 * Runs the scroll animations. To animate something, add data-m="fade | curtain | settle | draw"
 * to it, and data-d="250" for a delay in ms. The chalk line has its own file, snap.tsx.
 */
const kinds: Record<string, { from: gsap.TweenVars; to: gsap.TweenVars; seconds: number }> = {
  fade: { from: { opacity: 0, y: 22 }, to: { opacity: 1, y: 0 }, seconds: 0.9 },
  // The photo at the top of a page opens downward, like a blind.
  curtain: {
    from: { clipPath: "inset(0% 0% 100% 0%)" },
    to: { clipPath: "inset(0% 0% 0% 0%)" },
    seconds: 1.3,
  },
  // Photos settle into their frames.
  settle: { from: { scale: 1.12 }, to: { scale: 1 }, seconds: 2.6 },
  // The said and took lines on each project.
  draw: { from: { scaleX: 0 }, to: { scaleX: 1 }, seconds: 1.3 },
};

export function Motion() {
  const pathname = usePathname();

  useLayoutEffect(() => {
    const media = gsap.matchMedia();

    media.add("(prefers-reduced-motion: no-preference)", () => {
      // Each reveal waits, paused, until a tenth of the way into view. Plays once.
      const waiting = new Map<Element, gsap.core.Animation>();
      const observer = new IntersectionObserver(
        (entries) =>
          entries.forEach(({ target, isIntersecting, boundingClientRect }) => {
            if (!isIntersecting && boundingClientRect.top > 0) return;
            waiting.get(target)?.play();
            observer.unobserve(target);
          }),
        { rootMargin: "0px 0px -10% 0px" },
      );

      document.querySelectorAll<HTMLElement>("[data-m]").forEach((el) => {
        const kind = kinds[el.dataset.m ?? ""];
        if (!kind) return;
        gsap.set(el, kind.from);
        waiting.set(
          el,
          gsap.timeline({ paused: true }).fromTo(
            el,
            kind.from,
            {
              ...kind.to,
              duration: kind.seconds,
              ease: "calm",
              clearProps: "opacity,transform,clipPath",
            },
            Number(el.dataset.d ?? 0) / 1000,
          ),
        );
        observer.observe(el);
      });

      return () => observer.disconnect();
    });

    // From here on nothing waits for the script.
    document.documentElement.classList.remove("motion");

    // Opening an answer or filtering a list changes the page height.
    let timer: ReturnType<typeof setTimeout>;
    const watcher = new ResizeObserver(() => {
      clearTimeout(timer);
      timer = setTimeout(() => ScrollTrigger.refresh(), 150);
    });
    watcher.observe(document.body);

    return () => {
      clearTimeout(timer);
      watcher.disconnect();
      media.revert();
    };
  }, [pathname]);

  return null;
}
