import type { ImageKey } from "@/config/images";

export const after = {
  headline: "We still pick up.",
  intro:
    "Houses move, settle and get rained on. The day you get the keys is the day the second half of the job starts.",
  image: "porch" as ImageKey,
  coverTitle: "How long we stand behind it",
  cover: [
    {
      time: "One year",
      what: "Everything we touched",
      text: "Sticking doors, cracked grout, a tap that drips.",
    },
    {
      time: "Five years",
      what: "What keeps the water out",
      text: "Roof, windows, flashing and plumbing in the walls.",
    },
    { time: "Ten years", what: "What holds it up", text: "Slab, frame, trusses and straps." },
  ],
  folder: {
    headline: "Your house, in one folder",
    text: "On your phone, and on paper in a kitchen drawer. When you sell, it goes with the house.",
    items: [
      {
        title: "A photo of every wall",
        text: "Taken before the drywall, labeled by room. Look before you drill.",
      },
      {
        title: "Every paint color",
        text: "Name, number and which wall. For the scuff in the hallway in 2031.",
      },
      {
        title: "Every manual and serial number",
        text: "So a repair is one phone call and not an afternoon.",
      },
      {
        title: "Who did what",
        text: "The plumber, the electrician, the roofer, and how to reach them.",
      },
    ],
  },
  storms: {
    headline: "Before June",
    text: "Hurricane season runs from June 1 to November 30. Six jobs, one weekend. Tick them off as you go.",
    image: "afterRain" as ImageKey,
    done: "Done. Go to the beach.",
    tasks: [
      "Clear the gutters and check they run away from the house",
      "Walk the yard. Anything loose becomes a projectile",
      "Close every shutter or window once, to be sure it works",
      "Photograph each room for your insurance",
      "Trim branches that reach the roof",
      "Know where the water, power and gas turn off",
    ],
  },
  help: {
    headline: "Something not right?",
    reply: "We’ll tell you when we’re coming the same day.",
    urgent:
      "If water is coming in, turn it off at the meter first. Gas smell: leave, then call 911.",
  },
};
