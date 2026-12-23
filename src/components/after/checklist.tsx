"use client";

import { useSyncExternalStore } from "react";

const KEY = "storm-checklist";
const none = "[]";
let ticked: string | null = null;
const listeners = new Set<() => void>();

function read() {
  if (ticked === null) {
    try {
      ticked = localStorage.getItem(KEY) ?? none;
    } catch {
      ticked = none; // Storage can be blocked. The list still works until the page closes.
    }
  }
  return ticked;
}

function write(names: string[]) {
  ticked = JSON.stringify(names);
  try {
    localStorage.setItem(KEY, ticked);
  } catch {}
  listeners.forEach((tell) => tell());
}

function useTicked() {
  const raw = useSyncExternalStore(
    (tell) => {
      listeners.add(tell);
      return () => listeners.delete(tell);
    },
    read,
    () => none,
  );
  try {
    const names: unknown = JSON.parse(raw);
    return Array.isArray(names) ? names.map(String) : [];
  } catch {
    return [];
  }
}

type Props = { headline: string; text: string; tasks: string[]; done: string };

/** Ticks are remembered in the visitor's own browser, so they can come back to it. */
export function Checklist({ headline, text, tasks, done }: Props) {
  const names = useTicked();
  const left = tasks.filter((t) => !names.includes(t)).length;

  return (
    <div className="flex flex-wrap gap-x-column gap-y-9 px-gutter pt-[clamp(40px,5vw,72px)]">
      <div className="flex-[1_1_320px]">
        <h2 data-m="fade" className="text-section">
          {headline}
        </h2>
        <p className="mt-5 max-w-[26em] text-slate">{text}</p>
        <p
          aria-live="polite"
          className="mt-6.5 font-serif text-[40px] leading-[1.1] font-light tracking-[-0.045em]"
        >
          {left ? `${left} to go` : done}
        </p>
      </div>
      <div className="min-w-0 flex-[1.4_1_440px] border-b-2 border-ink">
        {tasks.map((task) => (
          <label
            key={task}
            className="flex cursor-pointer items-start gap-4.5 border-t-2 border-ink py-4 has-checked:text-slate has-checked:line-through"
          >
            <input
              type="checkbox"
              checked={names.includes(task)}
              onChange={(e) =>
                write(e.target.checked ? [...names, task] : names.filter((n) => n !== task))
              }
              className="mt-px size-6.5 shrink-0 cursor-pointer accent-ink"
            />
            {task}
          </label>
        ))}
      </div>
    </div>
  );
}
