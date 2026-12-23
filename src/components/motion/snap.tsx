"use client";

import { useEffect, useRef } from "react";

/** How far the string is from flat, `t` seconds after it is touched: pulled up, let go, settles. */
function pull(t: number) {
  if (t < 0.28) return t / 0.28;
  if (t > 1.4) return 0;
  return Math.exp(-(t - 0.28) * 5.5) * Math.cos((t - 0.28) * 46);
}

type Props = {
  height?: number;
  className?: string;
  /** Snap again whenever this changes. */
  again?: unknown;
};

/** The chalk line. It snaps once when it comes into view. */
export function Snap({ height = 60, className = "text-ink", again }: Props) {
  const line = useRef<SVGSVGElement>(null);
  const last = useRef(again);
  const middle = height / 2;
  const shape = (y: number) => `M0 ${middle} Q500 ${y} 1000 ${middle}`;

  useEffect(() => {
    const svg = line.current;
    if (!svg || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const path = svg.querySelector("path")!;
    const middle = height / 2;
    let frame = 0;

    const play = () => {
      let start = 0;
      const step = (now: number) => {
        start ||= now;
        const t = (now - start) / 1000;
        path.setAttribute(
          "d",
          `M0 ${middle} Q500 ${middle - pull(t) * middle * 1.7} 1000 ${middle}`,
        );
        if (t <= 1.4) frame = requestAnimationFrame(step);
      };
      frame = requestAnimationFrame(step);
    };

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        observer.disconnect();
        play();
      },
      { rootMargin: "0px 0px -10% 0px" },
    );
    if (last.current !== again) {
      last.current = again;
      play();
    } else observer.observe(svg);

    return () => {
      observer.disconnect();
      cancelAnimationFrame(frame);
      path.setAttribute("d", `M0 ${middle} Q500 ${middle} 1000 ${middle}`);
    };
  }, [again, height]);

  return (
    <svg
      ref={line}
      viewBox={`0 0 1000 ${height}`}
      preserveAspectRatio="none"
      aria-hidden="true"
      className={`block w-full ${className}`}
      style={{ height }}
    >
      <path
        d={shape(middle)}
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        vectorEffect="non-scaling-stroke"
      />
    </svg>
  );
}
