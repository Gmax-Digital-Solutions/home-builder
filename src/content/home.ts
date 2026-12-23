import type { ImageKey } from "@/config/images";

export const home = {
  hero: {
    headline: "The house you keep describing.",
    /** Comes out as "New homes and remodels around Tampa Bay. The price…" */
    before: "New homes and remodels around",
    after: ". The price, the date and your crew’s names, in writing before we start.",
    image: "terrace" as ImageKey,
  },
  worry: {
    headline: "You already know what you want. It’s the part in between that worries you.",
    text: "Strangers in the house. A number that keeps moving. Nobody calling back. So we settle those three before you sign anything.",
    image: "cooking" as ImageKey,
  },
  questions: [
    {
      title: "Will the price hold?",
      text: "You get a fixed price for the drawings you approve. If you change something, you see the new number and sign it before we do the work.",
    },
    {
      title: "Will it finish on time?",
      text: "Your schedule is on one page, week by week. Every Friday we send photos, what got done, and whether the date has moved.",
    },
    {
      title: "Who will be in my house?",
      text: "One site lead, the same person from first day to last. You’ll have their cell number and the name of everyone they let in.",
    },
  ],
  walls: {
    headline: "A photo of every wall before we close it.",
    text: "Pipes, wires, straps and studs, labeled by room. In ten years, when you want to hang something heavy or find a leak, you’ll know exactly where to look.",
    image: "frameAbove" as ImageKey,
  },
  work: {
    text: "Every house we show has both numbers next to it, and the reason they’re different.",
    link: "See our work",
  },
  starts: { headline: "Where are you starting from?" },
  price: {
    title: "What moves the number",
    text: "The bigger the words, the bigger the effect on your price. Ask us about the big ones first.",
    /** Largest effect first. The type shrinks by itself. */
    items: [
      "Square feet",
      "The flood zone",
      "Moving walls, moving pipes",
      "Impact windows and the roof",
      "Cabinets and countertops",
      "The faucet you’ve been agonizing over",
    ],
  },
  visit: {
    headline: "Walk us through it.",
    text: "We come to the lot or the house for an hour, free. You talk, we measure. Within a week you’ll have a price range and a rough schedule, and it’s yours to keep, whoever you hire.",
    phone: "A builder picks up.",
    image: "meeting" as ImageKey,
  },
};
