"use client";

import { useEffect, useRef, useState, useTransition } from "react";
import { requestVisit } from "@/app/visit/actions";
import { phoneHref, site } from "@/config/site";
import { visit, whatOptions, whenOptions } from "@/content/visit";
import type { VisitInput } from "@/lib/visit";
import { useTrial } from "@/components/demo/store";

type BlankProps = {
  label: string;
  value: string;
  options: readonly string[];
  onChange: (value: string) => void;
};

function Blank({ label, value, options, onChange }: BlankProps) {
  return (
    <select
      aria-label={label}
      value={value}
      onChange={(e) => onChange(e.target.value)}
      className="blank"
    >
      {options.map((o) => (
        <option key={o}>{o}</option>
      ))}
    </select>
  );
}

const big = "max-w-[17em] font-serif text-sentence font-light";

export function VisitForm({ isDemo }: { isDemo: boolean }) {
  // In the demo, a visitor's own city comes first.
  const city = useTrial().city.trim();
  const towns = city ? [city, ...site.towns.filter((t) => t !== city)] : site.towns;

  const [answers, setAnswers] = useState<VisitInput>({
    what: whatOptions[0],
    where: "",
    when: whenOptions[0],
    name: "",
    reach: "",
  });
  const where = towns.includes(answers.where) ? answers.where : towns[0];
  const [error, setError] = useState<{ field?: string; message: string } | null>(null);
  const [done, setDone] = useState(false);
  const [sending, start] = useTransition();
  const form = useRef<HTMLFormElement>(null);
  const result = useRef<HTMLHeadingElement>(null);

  useEffect(() => {
    if (done) result.current?.focus();
  }, [done]);

  const set = (change: Partial<VisitInput>) => {
    setAnswers((a) => ({ ...a, ...change }));
    setError(null);
  };

  function submit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const website = String(new FormData(event.currentTarget).get("website") ?? "");
    setError(null);
    start(async () => {
      try {
        const answer = await requestVisit({ ...answers, where, website });
        if (answer.ok) return setDone(true);
        setError(answer);
        form.current?.querySelector<HTMLInputElement>(`input[name="${answer.field}"]`)?.focus();
      } catch {
        setError({ message: "We couldn’t send that. Check your connection and try again." });
      }
    });
  }

  if (done)
    return (
      <div>
        <h2 ref={result} tabIndex={-1} className={`${big} leading-[1.2] outline-none`}>
          Thanks, {answers.name.trim()}. {visit.reply}
        </h2>
        <p className="mt-6.5 max-w-[34em] text-slate">
          You told us you have {answers.what} in {where} and want to start {answers.when}. We’ll use{" "}
          {answers.reach.trim()}.{isDemo && " This is a sample site, so nothing was sent."}
        </p>
        <button
          type="button"
          onClick={() => setDone(false)}
          className="mt-5 min-h-12 border-b-2 border-ink py-2.5 font-medium"
        >
          Change something
        </button>
      </div>
    );

  const field = (name: "name" | "reach") => ({
    name,
    value: answers[name],
    onChange: (e: React.ChangeEvent<HTMLInputElement>) => set({ [name]: e.target.value }),
    "aria-invalid": error?.field === name,
    "aria-describedby": "visit-error",
    className: "field",
  });

  return (
    <form ref={form} onSubmit={submit} noValidate>
      <p className={big}>
        I have{" "}
        <Blank
          label="What you have"
          value={answers.what}
          options={whatOptions}
          onChange={(what) => set({ what: what as VisitInput["what"] })}
        />{" "}
        in{" "}
        <Blank
          label="Where it is"
          value={where}
          options={towns}
          onChange={(where) => set({ where })}
        />{" "}
        and I’d like to start{" "}
        <Blank
          label="When to start"
          value={answers.when}
          options={whenOptions}
          onChange={(when) => set({ when: when as VisitInput["when"] })}
        />
        .
      </p>
      <div className="mt-[clamp(44px,5vw,76px)] flex max-w-[1000px] flex-wrap gap-x-[clamp(28px,4vw,60px)] gap-y-7.5">
        <label className="min-w-0 flex-[1_1_260px]">
          Your name
          <input type="text" autoComplete="name" maxLength={80} {...field("name")} />
        </label>
        <label className="min-w-0 flex-[1_1_260px]">
          Phone or email
          <input type="text" autoComplete="email" maxLength={120} {...field("reach")} />
        </label>
      </div>
      <input
        name="website"
        tabIndex={-1}
        autoComplete="off"
        aria-hidden="true"
        className="hidden"
      />
      <p id="visit-error" role="alert" className="mt-4.5 min-h-7 font-semibold text-error">
        {error?.message}
      </p>
      <div className="mt-3.5 flex flex-wrap items-center gap-x-8 gap-y-4.5">
        <button type="submit" disabled={sending} className="press px-7 py-[17px]">
          {sending ? "Sending" : visit.button}
        </button>
        <p className="text-slate">
          Or call{" "}
          <a href={phoneHref} className="font-semibold link text-ink">
            {site.contact.phone}
          </a>
          , {site.contact.hours}.
        </p>
      </div>
    </form>
  );
}
