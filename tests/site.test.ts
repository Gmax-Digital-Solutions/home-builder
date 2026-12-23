import { existsSync } from "node:fs";
import { describe, expect, it } from "vitest";
import { images } from "@/config/images";
import { palettes, type Palette } from "@/config/palettes";
import { jobs, payment, stageAt } from "@/content/schedule";
import { daysText, nextProject, priceText, projects, totals } from "@/content/work";
import { visitSchema } from "@/lib/visit";

const light = (hex: string) =>
  [1, 3, 5]
    .map((i) => parseInt(hex.slice(i, i + 2), 16) / 255)
    .map((c) => (c <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4))
    .reduce((sum, c, i) => sum + c * [0.2126, 0.7152, 0.0722][i], 0);
const contrast = (a: string, b: string) => {
  const [hi, lo] = [light(a), light(b)].sort((x, y) => y - x);
  return (hi + 0.05) / (lo + 0.05);
};

describe("colours", () => {
  type Colour = Exclude<keyof Palette, "label"> | "white";
  // The last number is the least contrast allowed: 4.5 for reading text, 3 for large type.
  const pairs: [Colour, Colour, number][] = [
    ["ink", "white", 4.5],
    ["ink", "primer", 4.5],
    ["ink", "pine", 4.5],
    ["ink", "pineHover", 4.5],
    ["night", "white", 4.5],
    ["slate", "white", 4.5],
    ["slate", "primer", 4.5],
    ["sky", "ink", 4.5],
    ["pine", "ink", 4.5],
    ["idle", "white", 3],
  ];
  for (const p of Object.values(palettes))
    it.each(pairs)(`${p.label}: %s on %s is readable`, (a, b, least) => {
      const hex = (k: Colour) => (k === "white" ? "#FFFFFF" : p[k]);
      expect(contrast(hex(a), hex(b))).toBeGreaterThanOrEqual(least);
    });
});

describe("photos", () => {
  it.each(Object.values(images))("$src exists", ({ src }) =>
    expect(existsSync(`public${src}`)).toBe(true),
  );
});

describe("projects", () => {
  it("uses each address once", () =>
    expect(new Set(projects.map((p) => p.slug)).size).toBe(projects.length));
  it.each(projects)("$name: the days explain the weeks", (p) =>
    expect(totals(p.changes).days).toBe((p.took - p.said) * 7),
  );
  it.each(projects)("$name: has two or more photos to switch between, or none", (p) =>
    expect(p.views?.items.length ?? 2).toBeGreaterThanOrEqual(2),
  );
  it("adds up the long house", () =>
    expect(totals(projects[0].changes)).toEqual({ price: 3650, days: 7 }));
  it("writes changes the way people read them", () => {
    expect([1850, -2300, 0].map((n) => priceText(n))).toEqual(["+$1,850", "−$2,300", "$0"]);
    expect(priceText(0, true)).toBe("We paid");
    expect([4, -7, 0].map(daysText)).toEqual(["+4", "−7", "0"]);
  });
  it("links the last project back to the first", () =>
    expect(nextProject(projects.at(-1)!.slug)).toBe(projects[0]));
});

describe("schedule", () => {
  it.each(jobs)("$name: payments add up to 100%", (job) =>
    expect(job.stages.reduce((sum, s) => sum + s.pay.percent, 0)).toBe(100),
  );
  it.each(jobs)("$name: stages are in order and fit the weeks", (job) => {
    const weeks = job.stages.map((s) => s.from);
    expect(weeks).toEqual([...weeks].sort((a, b) => a - b));
    expect(weeks[0]).toBe(1);
    expect(weeks.at(-1)!).toBeLessThanOrEqual(job.weeks);
  });
  it("finds the stage for a week", () => {
    expect(stageAt(jobs[0], 17).name).toBe("Slab");
    expect(stageAt(jobs[0], 18).name).toBe("Frame and roof");
    expect(payment(jobs[0], stageAt(jobs[0], 52))).toBe(
      "The last 5%, only after your list is done.",
    );
  });
});

describe("site visit form", () => {
  const good = {
    what: "a tired house" as const,
    where: "Dunedin",
    when: "soon" as const,
    name: "Ana",
    reach: "(813) 555-0142",
  };
  it.each(["(813) 555-0142", "+1 813 555 0142", " ana@example.com "])("accepts %s", (reach) =>
    expect(visitSchema.safeParse({ ...good, reach }).success).toBe(true),
  );
  it.each([
    ["no name", { name: "  " }],
    ["a short number", { reach: "555-0142" }],
    ["half an email", { reach: "ana@example" }],
    ["words with digits in them", { reach: "call 8135550142 now" }],
    ["something we don’t offer", { what: "a castle" }],
  ])("refuses %s", (_, change) =>
    expect(visitSchema.safeParse({ ...good, ...change }).success).toBe(false),
  );
});
