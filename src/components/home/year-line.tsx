"use client";

import { useState } from "react";
import { jobs, payment, scheduleNote, stageAt } from "@/content/schedule";
import { Snap } from "@/components/motion/snap";
import { useSwap } from "@/components/motion/use-swap";

const startWeek = (job: number) => jobs[job].stages[2].from;

/** The whole job as a line. Drag the timber block to see what happens in any week. */
export function YearLine() {
  const [at, setAt] = useState(0);
  const [week, setWeek] = useState(startWeek(0));
  const job = jobs[at];
  const stage = stageAt(job, week);
  const details = useSwap<HTMLDivElement>(stage);

  return (
    <section className="mt-[clamp(96px,12vw,176px)] bg-ink py-band text-white">
      <div className="flex flex-wrap items-end justify-between gap-x-15 gap-y-8 px-gutter">
        <h2 className="flex-[1_1_480px] text-big">{job.title}</h2>
        <div role="group" aria-label="Type of job" className="flex flex-wrap gap-x-7 gap-y-1">
          {jobs.map((j, i) => (
            <button
              key={j.name}
              type="button"
              aria-pressed={i === at}
              onClick={() => {
                setAt(i);
                setWeek(startWeek(i));
              }}
              className="tab text-sky hover:text-white aria-pressed:border-pine aria-pressed:text-white"
            >
              {j.name}
            </button>
          ))}
        </div>
      </div>

      <div className="relative mt-[clamp(40px,5vw,72px)] h-[120px]">
        <div className="absolute inset-0">
          <Snap height={120} again={at} className="text-white" />
        </div>
        <div className="absolute inset-x-gutter top-8">
          <div aria-hidden="true" className="absolute inset-x-[22px] top-0 h-14">
            {job.stages.map((s) => (
              <span
                key={s.name}
                className="absolute top-3.5 h-7 w-0.5 bg-white"
                style={{ left: `${((s.from - 1) / (job.weeks - 1)) * 100}%` }}
              />
            ))}
          </div>
          <input
            type="range"
            min={1}
            max={job.weeks}
            value={week}
            onChange={(e) => setWeek(Number(e.target.value))}
            aria-label="Week of the job"
            aria-valuetext={`Week ${week}, ${stage.name}`}
            className="week relative"
          />
        </div>
      </div>

      <div
        ref={details}
        className="flex min-h-[190px] flex-wrap gap-x-[clamp(32px,5vw,80px)] gap-y-8 px-gutter"
      >
        <div className="flex-[1_1_340px]">
          <p className="text-sky">
            Week {week} of {job.weeks}
          </p>
          <h3 className="mt-2 text-sub">{stage.name}</h3>
        </div>
        <dl className="grid flex-[2_1_460px] grid-cols-[repeat(auto-fit,minmax(min(100%,170px),1fr))] gap-x-8 gap-y-7">
          {[
            ["What happens", stage.what],
            ["What you decide", stage.you],
            ["What you pay", payment(job, stage)],
          ].map(([title, text]) => (
            <div key={title}>
              <dt className="mb-1.5 text-sky">{title}</dt>
              <dd>{text}</dd>
            </div>
          ))}
        </dl>
      </div>

      <div
        role="group"
        aria-label="Jump to a stage"
        className="flex flex-wrap gap-x-7 gap-y-1 px-gutter pt-8"
      >
        {job.stages.map((s) => (
          <button
            key={s.name}
            type="button"
            aria-pressed={s === stage}
            onClick={() => setWeek(s.from)}
            className="min-h-11 text-small text-sky hover:text-white aria-pressed:text-pine"
          >
            {s.name}
          </button>
        ))}
      </div>
      <p className="mt-7 px-gutter text-fine text-sky">{scheduleNote}</p>
    </section>
  );
}
