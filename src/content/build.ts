import type { ImageKey } from "@/config/images";
import { dollars, site } from "@/config/site";

const { newHomePerSquareFoot, wholeHouseFrom, kitchenFrom, bathroomFrom } = site.prices;
const exampleSize = 2400;

export type BuildKind = {
  /** Used in links: /build#lot */
  id: string;
  name: string;
  /** The line on the home page. */
  short: string;
  lead: string;
  price: string;
  priceNote: string;
  included: string[];
  notIncluded: string[];
  image: ImageKey;
  second: ImageKey;
};

export const build = {
  headline: "Start from what you have.",
  intro:
    "Three kinds of job, each with what it costs, what’s in the price and, just as important, what isn’t.",
  closing: {
    headline: "Not sure which one you are?",
    text: "Plenty of people aren’t. Some first visits end with “maybe we should just move the wall”.",
    image: "meeting" as ImageKey,
  },
};

export const kinds: BuildKind[] = [
  {
    id: "lot",
    name: "An empty lot",
    short: `A new home, from the soil test to the keys. From $${newHomePerSquareFoot} a square foot, about a year.`,
    lead: "We test the ground, draw the house, take it through the county and build it. You deal with one company and one person.",
    price: `From $${newHomePerSquareFoot} a square foot`,
    priceNote: `About a year. A ${exampleSize.toLocaleString("en-US")} square foot home starts around ${dollars(exampleSize * newHomePerSquareFoot)}, before the land.`,
    included: [
      "Drawings, engineering and permits",
      "Slab, frame, roof and impact windows",
      "Kitchen, bathrooms, floors and paint",
      "Driveway and first planting",
    ],
    notIncluded: [
      "The land",
      "A pool, which we price separately",
      "Furniture and window coverings",
      "Fill, if the flood map asks for more height",
    ],
    image: "trusses",
    second: "threeGables",
  },
  {
    id: "house",
    name: "A tired house",
    short: `A whole-house remodel on the street you already love. From ${dollars(wholeHouseFrom)}, about seven months.`,
    lead: "Good street, good trees, wrong house. We keep what’s worth keeping and make the rest feel like it was always meant to be this way.",
    price: `From ${dollars(wholeHouseFrom)}`,
    priceNote:
      "About seven months. Most families move out for the middle four, and we plan that with you.",
    included: [
      "Drawings, engineering and permits",
      "New wiring and pipes where walls open",
      "Kitchen, bathrooms, floors and paint",
      "Dust walls and a clean site every Friday",
    ],
    notIncluded: [
      "Rent while you’re out",
      "Termite or water damage we can’t see yet",
      "Moving and storage",
    ],
    image: "yellowBungalow",
    second: "strippedBack",
  },
  {
    id: "room",
    name: "One bad room",
    short: `A kitchen or bathroom that finally works. Kitchens from ${dollars(kitchenFrom)}, about fourteen weeks.`,
    lead: "The kitchen with no counter. The bathroom with the soft floor. One room, done properly, with the rest of the house left alone.",
    price: `Kitchens from ${dollars(kitchenFrom)}`,
    priceNote: `About fourteen weeks. Bathrooms start at ${dollars(bathroomFrom)} and take about nine.`,
    included: [
      "Drawings and permits",
      "Cabinets, counters, tile and lights",
      "A temporary kitchen, so you can still cook",
      "Taking the old one away",
    ],
    notIncluded: [
      "Appliances, so you can shop the sales",
      "Moving gas or drains more than six feet",
    ],
    image: "windowKitchen",
    second: "kitchenMidway",
  },
];
