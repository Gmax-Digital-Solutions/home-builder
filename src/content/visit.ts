import type { ImageKey } from "@/config/images";

/** The form reads: I have [what] in [where] and I'd like to start [when]. */
export const whatOptions = [
  "an empty lot",
  "a tired house",
  "a bad kitchen",
  "a bad bathroom",
] as const;
export const whenOptions = ["soon", "this year", "next year", "when it makes sense"] as const;

export const visit = {
  headline: "Tell us in one sentence.",
  button: "Plan my site visit",
  reply: "We’ll be in touch by tomorrow evening to pick a day.",
  hour: {
    headline: "What happens in the hour",
    image: "meeting" as ImageKey,
    items: [
      {
        title: "You show us around",
        text: "Start with what drives you mad. Plans, photos and half-ideas are all welcome.",
      },
      {
        title: "We measure and look up",
        text: "Flood zone, setbacks, what’s holding up the wall you want gone.",
      },
      {
        title: "You get an honest range",
        text: "Within a week, on paper, with a rough schedule. If we’re not right for it, we’ll say who is.",
      },
    ],
  },
  bring: {
    headline: "Handy to have, not required",
    items: [
      "A survey of the lot, if you have one",
      "Photos of rooms you like, and one you can’t stand",
      "The number you’d be comfortable spending",
      "Everyone who gets a say",
    ],
  },
};
