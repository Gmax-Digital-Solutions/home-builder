import type { ImageKey } from "@/config/images";

/**
 * Every project on the site. Each one gets its own page at /work/<slug>.
 * `said` and `took` are weeks. The days in `changes` must explain the difference,
 * and `npm test` checks that they do.
 */
export type ProjectKind = "home" | "house" | "room";
export type Change = {
  what: string;
  /** Dollars. Use a minus for money saved. */
  price: number;
  /** Shows "We paid" instead of a price. */
  wePaid?: boolean;
  days: number;
};
export type Project = {
  slug: string;
  kind: ProjectKind;
  name: string;
  /** Under the name on the work page. */
  what: string;
  said: number;
  took: number;
  why: string;
  image: ImageKey;
  /** How much room it gets on the work page. */
  size: "medium" | "large" | "full";
  /** Beside the headline on its own page. */
  intro: string;
  headline: string;
  story: string[];
  /** Photos people can switch between. Needs two or more. */
  views?: { label: string; items: { name: string; note: string; image: ImageKey }[] };
  changes: Change[];
};

export const work = {
  headline: "What we said. What it took.",
  intro:
    "Every house here shows the weeks we promised and the weeks it really took. Some ran over. We tell you why.",
  filters: [
    { id: "all", label: "Everything" },
    { id: "home", label: "New homes" },
    { id: "house", label: "Whole houses" },
    { id: "room", label: "Rooms" },
  ] as const,
  changesTitle: "What changed along the way",
  changesText:
    "Every job changes. This is the full list from this one, with the price and the days, as the owners signed it.",
  closing: {
    headline: "Yours would go here.",
    text: "Bring the lot, the house or the room. We’ll tell you how long we think it takes, and then you can hold us to it.",
    image: "palms" as ImageKey,
  },
};

export const projects: Project[] = [
  {
    slug: "the-long-house",
    kind: "home",
    name: "The long house",
    what: "New home, Safety Harbor",
    said: 52,
    took: 53,
    why: "Softer soil by the driveway than the test showed. We paid for the deeper footing.",
    image: "longHouse",
    size: "full",
    intro:
      "A new home in Safety Harbor for a couple, three kids and a grandmother who wanted her own front door.",
    headline:
      "They didn’t want a big house. They wanted everyone home, and somewhere to get away from everyone.",
    story: [
      "So it’s one room deep and very long. The kitchen sits in the middle where nobody can avoid it. The grandmother’s rooms are at one end, the kids’ at the other, and there’s a door that closes in between.",
      "3,600 square feet. The floor sits three feet above the flood line, on ground that turned out softer than the test said.",
    ],
    views: {
      label: "Walk the rooms",
      items: [
        {
          name: "Living room",
          note: "Five windows, each lined up on a tree. We walked it at full size in the framing stage and moved one.",
          image: "livingRoom",
        },
        {
          name: "Kitchen",
          note: "An island long enough for homework at one end and dinner at the other.",
          image: "longHouseKitchen",
        },
        {
          name: "Breakfast corner",
          note: "Faces east. It’s the warmest spot in the house until about ten.",
          image: "breakfastCorner",
        },
        {
          name: "Her bathroom",
          note: "No step into the shower, a bench, and solid blocking in the wall for a rail if she ever wants one.",
          image: "bathroom",
        },
      ],
    },
    changes: [
      { what: "Kitchen window moved two feet, toward the oak", price: 1850, days: 0 },
      {
        what: "Hall tile swapped for the same oak floor as the living room",
        price: -2300,
        days: 0,
      },
      { what: "Deeper footing by the driveway, soft soil", price: 0, wePaid: true, days: 4 },
      { what: "Outdoor shower, asked for in July", price: 4100, days: 3 },
    ],
  },
  {
    slug: "the-yellow-bungalow",
    kind: "house",
    name: "The yellow bungalow",
    what: "Whole-house remodel, Gulfport",
    said: 30,
    took: 33,
    why: "Termites in the back wall. Three more weeks, agreed in writing the day we found them.",
    image: "yellowBungalow",
    size: "large",
    intro: "A whole-house remodel in Gulfport for two people who had been told to start again.",
    headline: "Everyone told them to knock it down. They’d bought it for the porch.",
    story: [
      "So the front stays the way the street knows it. Behind the red door almost everything is new: the wiring, the pipes, and one kitchen where there used to be three small rooms.",
      "1,450 square feet. We opened the back wall in week nine and found that termites had been there first.",
    ],
    views: {
      label: "See it change",
      items: [
        {
          name: "Stripped back",
          note: "Week ten. The bright studs are new. Everything dark was on its way out.",
          image: "strippedBack",
        },
        {
          name: "Nearly there",
          note: "Cabinets in, counters wrapped, and a ladder that lived here for a month.",
          image: "kitchenMidway",
        },
      ],
    },
    changes: [
      { what: "Back wall rebuilt after termites", price: 9400, days: 21 },
      { what: "Old pine floor found under the carpet, sanded and kept", price: -3900, days: 0 },
      { what: "Two more outlets on the porch", price: 240, days: 0 },
    ],
  },
  {
    slug: "three-gables",
    kind: "home",
    name: "Three gables",
    what: "New home, Dunedin",
    said: 54,
    took: 53,
    why: "Dry spring. The roof went on a week early.",
    image: "threeGables",
    size: "medium",
    intro: "A new home in Dunedin for a family who were tired of drawing straws for bedrooms.",
    headline: "One roof for each kid. It started as a joke, and then it was the plan.",
    story: [
      "Each gable has a bedroom under it, with its own slope and its own window. Downstairs is one long room that opens onto the porch, because that’s where they all end up anyway.",
      "2,900 square feet. A dry spring let the roof go on a week early, and we handed the week back.",
    ],
    views: {
      label: "See it change",
      items: [
        {
          name: "The roof",
          note: "The day it started to look like the drawing. One crane, one long morning.",
          image: "trusses",
        },
        {
          name: "The frame",
          note: "The big room before it had walls. Look for our chalk on the floor.",
          image: "framedRoom",
        },
      ],
    },
    changes: [
      { what: "Porch made two feet deeper, to fit a table", price: 2600, days: 0 },
      { what: "Garage doors changed from wood to steel", price: -1750, days: 0 },
      { what: "No rain days in April", price: 0, days: -7 },
    ],
  },
  {
    slug: "eight-feet-of-window",
    kind: "room",
    name: "Eight feet of window",
    what: "Kitchen, Seminole Heights",
    said: 14,
    took: 14,
    why: "The window came first. Everything else was drawn around it.",
    image: "windowKitchen",
    size: "medium",
    intro: "A kitchen in Seminole Heights that used to face a wall.",
    headline: "She wanted to see the trees while she did the dishes.",
    story: [
      "So we found the widest window that wall could carry and put the counter underneath it. There are no upper cabinets on that side. Nobody has missed them.",
      "210 square feet. The beam over the window went in on a Tuesday, and the wall was closed by Friday.",
    ],
    changes: [
      { what: "Drawers instead of doors under the window", price: 1280, days: 0 },
      { what: "Range moved ten inches, so two people can pass", price: 640, days: 0 },
      { what: "Lights they already owned, which we hung", price: -420, days: 0 },
    ],
  },
  {
    slug: "the-pool-house",
    kind: "home",
    name: "The pool house",
    what: "New guest house, St. Petersburg",
    said: 26,
    took: 29,
    why: "A storm in September. We tied it down, waited, and started again.",
    image: "poolHouse",
    size: "large",
    intro: "A guest house in St. Petersburg for a visitor who stays all winter.",
    headline: "Her mother comes for three months at a time. That’s not a guest, that’s a neighbor.",
    story: [
      "So she has her own kitchen, her own front door and a clear view of the grandchildren in the pool. The glass slides all the way back, and the roof reaches out far enough to keep the sun off her chair.",
      "640 square feet. A storm in September stopped us for two and a half weeks. Nothing was lost but the time.",
    ],
    changes: [
      {
        what: "Storm in September: tied down, waited, dried out",
        price: 0,
        wePaid: true,
        days: 17,
      },
      { what: "Roof made a foot deeper, for the shade", price: 3200, days: 4 },
    ],
  },
  {
    slug: "a-shower-with-no-step",
    kind: "room",
    name: "A shower with no step",
    what: "Bathroom, Tampa",
    said: 9,
    took: 9,
    why: "Built for knees that will be eighty one day.",
    image: "bathroom",
    size: "full",
    intro: "A bathroom in Tampa for two people who plan on staying put.",
    headline: "He still runs every morning. This one is for later.",
    story: [
      "The floor runs flat from the door to the drain. There’s solid wood behind the tile where a rail would go, and you’d never know it was there.",
      "110 square feet. The tub stayed, because she likes it.",
    ],
    changes: [
      { what: "Her tub kept, and moved under the window", price: -1100, days: 0 },
      { what: "A longer shelf in the shower wall", price: 180, days: 0 },
    ],
  },
];

export const findProject = (slug: string) => projects.find((p) => p.slug === slug);
export const nextProject = (slug: string) =>
  projects[(projects.findIndex((p) => p.slug === slug) + 1) % projects.length];
export const totals = (changes: Change[]) =>
  changes.reduce((t, c) => ({ price: t.price + c.price, days: t.days + c.days }), {
    price: 0,
    days: 0,
  });

const signed = (n: number, text: string) => (n === 0 ? text : `${n > 0 ? "+" : "−"}${text}`);
export const priceText = (price: number, wePaid?: boolean) =>
  wePaid ? "We paid" : signed(price, `$${Math.abs(price).toLocaleString("en-US")}`);
export const daysText = (days: number) => signed(days, String(Math.abs(days)));
