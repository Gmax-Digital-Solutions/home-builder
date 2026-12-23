/**
 * The "Your year, on one line" section. `from` is the week a stage starts.
 * Payments must add up to 100% for each job, and `npm test` checks that they do.
 */
export type Stage = {
  from: number;
  name: string;
  what: string;
  you: string;
  pay: { percent: number; when: string };
};
export type Job = { name: string; title: string; weeks: number; stages: Stage[] };

const last = { percent: 5, when: "only after your list is done" };
const keys = {
  name: "Walk-through and keys",
  what: "We walk every room with you and fix what you find.",
  you: "When you’re happy.",
  pay: last,
};

export const jobs: Job[] = [
  {
    name: "New home",
    title: "Your year, on one line.",
    weeks: 52,
    stages: [
      {
        from: 1,
        name: "Drawings and permits",
        what: "We draw it, price it and take it through the county.",
        you: "The floor plan, the budget and how it sits on the lot.",
        pay: { percent: 10, when: "when you sign" },
      },
      {
        from: 13,
        name: "Slab",
        what: "The ground is tested, leveled and poured.",
        you: "Where the plumbing comes up. After this it’s concrete.",
        pay: { percent: 15, when: "when the slab passes inspection" },
      },
      {
        from: 18,
        name: "Frame and roof",
        what: "Walls stand up and the roof goes on. It looks like a house.",
        you: "Walk the rooms at full size and move a door while it’s easy.",
        pay: { percent: 25, when: "when the roof is dried in" },
      },
      {
        from: 27,
        name: "Windows, wires and pipes",
        what: "Impact glass goes in, then everything that hides in the walls.",
        you: "Every outlet, switch and light. Bring your furniture sizes.",
        pay: { percent: 20, when: "when the walls pass inspection" },
      },
      {
        from: 34,
        name: "Finishes",
        what: "Drywall, tile, cabinets, floors, paint.",
        you: "Very little. You chose it all by week 20, so nothing waits.",
        pay: { percent: 25, when: "when the cabinets are in" },
      },
      { from: 48, ...keys },
    ],
  },
  {
    name: "Whole-house remodel",
    title: "Your seven months, on one line.",
    weeks: 30,
    stages: [
      {
        from: 1,
        name: "Drawings and permits",
        what: "We measure the house you have and draw the one you want.",
        you: "What stays, what goes, and where you’ll live meanwhile.",
        pay: { percent: 10, when: "when you sign" },
      },
      {
        from: 9,
        name: "Strip out",
        what: "Old finishes come out. We find what the walls were hiding.",
        you: "What to do about anything we find, with a price for each.",
        pay: { percent: 15, when: "when the house is clear" },
      },
      {
        from: 12,
        name: "Walls, wires and pipes",
        what: "Openings are cut and everything behind the walls is made new.",
        you: "Every outlet, switch and light.",
        pay: { percent: 25, when: "when the walls pass inspection" },
      },
      {
        from: 19,
        name: "Windows and drywall",
        what: "The house closes up and gets quiet again.",
        you: "Paint colors, on the real walls in real light.",
        pay: { percent: 20, when: "when the drywall is done" },
      },
      {
        from: 23,
        name: "Finishes",
        what: "Cabinets, tile, floors and paint.",
        you: "Very little. It was all ordered by week 10.",
        pay: { percent: 25, when: "when the cabinets are in" },
      },
      { from: 29, ...keys },
    ],
  },
  {
    name: "Kitchen",
    title: "Your fourteen weeks, on one line.",
    weeks: 14,
    stages: [
      {
        from: 1,
        name: "Measure and order",
        what: "We draw it and order it. Your old kitchen still works.",
        you: "Layout, cabinets, counters and appliances.",
        pay: { percent: 10, when: "when you sign" },
      },
      {
        from: 7,
        name: "Strip out",
        what: "The old one goes. We set up a sink and a fridge elsewhere.",
        you: "Where the temporary kitchen goes.",
        pay: { percent: 30, when: "when the cabinets arrive" },
      },
      {
        from: 8,
        name: "Wires and pipes",
        what: "Power, water and gas move to their new places.",
        you: "Final spots for outlets and lights.",
        pay: { percent: 25, when: "when it passes inspection" },
      },
      {
        from: 10,
        name: "Cabinets and counters",
        what: "Cabinets go in, stone is measured, then cut and set.",
        you: "Handles. Hold a few before you choose.",
        pay: { percent: 30, when: "when the counters are in" },
      },
      {
        from: 13,
        name: "Walk-through",
        what: "We cook you something on it, then fix what you find.",
        you: "When you’re happy.",
        pay: last,
      },
    ],
  },
];

export const scheduleNote =
  "A typical job. Permits, storms and your own changes can move it. Yours comes with real dates.";

export const stageAt = (job: Job, week: number) => job.stages.findLast((s) => week >= s.from)!;

export const payment = (job: Job, { pay }: Stage) =>
  pay === job.stages.at(-1)!.pay
    ? `The last ${pay.percent}%, ${pay.when}.`
    : `${pay.percent}% ${pay.when}.`;
