import type { ImageKey } from "@/config/images";

export type Step = { when: string; name: string; text: string; hear: string; image?: ImageKey };

export const howItGoes: {
  headline: string;
  intro: string;
  steps: Step[];
  friday: {
    headline: string;
    text: string;
    week: string;
    sent: string;
    lines: string[];
    photos: [ImageKey, ImageKey];
    facts: { label: string; value: string }[];
  };
  questionsTitle: string;
  questions: { q: string; a: string }[];
  closing: { headline: string; text: string; image: ImageKey };
} = {
  headline: "No surprises is a schedule, not a promise.",
  intro: "Here’s the whole thing, in order, and when you’ll hear from us.",
  steps: [
    {
      when: "Day one",
      name: "We walk it with you",
      text: "An hour at the lot or the house. You talk, we measure. You’ll get a price range and a rough schedule within a week, and they’re yours to keep.",
      hear: "You’ll hear from the person who will price your job, not a salesperson.",
    },
    {
      when: "Weeks 1 to 8",
      name: "We draw it and price it",
      text: "Drawings you can read, then one fixed price for exactly what’s drawn. We take the permits through the county for you.",
      hear: "You’ll hear from us every week, even when the county has said nothing.",
      image: "plans",
    },
    {
      when: "Weeks 6 to 14",
      name: "You choose, once",
      text: "Tile, taps, handles, paint. You choose it all before we need it, with samples in your hands, so nothing waits on a decision.",
      hear: "You’ll get one list with one date on it.",
    },
    {
      when: "Most of the year",
      name: "We build",
      text: "Your site lead is there every day. You can walk the rooms at full size while they’re still studs, and move a door while it’s easy.",
      hear: "You’ll hear from your site lead every Friday. See one below.",
      image: "framedRoom",
    },
    {
      when: "Before the drywall",
      name: "We photograph the walls",
      text: "Every pipe, wire and strap, room by room, before it’s covered up for good.",
      hear: "You’ll get the set the same day.",
      image: "tapeMeasure",
    },
    {
      when: "The last two weeks",
      name: "You hand us the list",
      text: "Walk every room with blue tape and mark anything that bothers you. We fix it. Then you pay the last 5%.",
      hear: "You’ll hear from us again at 30 days, six months and a year.",
    },
  ],
  friday: {
    headline: "Every Friday, one of these.",
    text: "From your site lead’s phone to yours. Good weeks and bad ones.",
    week: "Week 23 of 52",
    sent: "Friday, 4:10 pm",
    lines: [
      "Roof’s on and dry. Rained Tuesday and Wednesday, so we worked inside and swapped two days around.",
      "Next week the windows arrive. Come by Thursday after four if you want to stand in the kitchen.",
    ],
    photos: ["trusses", "framedRoom"],
    facts: [
      { label: "Finish date", value: "hasn’t moved" },
      { label: "Price", value: "hasn’t moved" },
    ],
  },
  questionsTitle: "The questions people save for the end",
  questions: [
    {
      q: "What if you find something behind the wall?",
      a: "We stop, photograph it and call you that day. You get a price to fix it and how many days it adds. Nothing happens until you’ve signed.",
    },
    {
      q: "Can we live there while you work?",
      a: "For a kitchen or a bathroom, yes. For a whole house, most families move out for the middle four months. We’ll plan the dates with you before you sign.",
    },
    {
      q: "What if a hurricane comes?",
      a: "We watch the forecast from June to November. When a warning goes up we tie down the site, move materials inside and tell you what we did. Those days get added to the schedule, and you’ll see how many.",
    },
    {
      q: "What if we change our minds?",
      a: "People do. You’ll get the new price and the new date in writing, usually within two days, and you choose whether it’s worth it.",
    },
    {
      q: "When do we pay?",
      a: "In stages, and always after something is finished that you can see. Never more than 10% to start, and the last 5% only when your list is done.",
    },
  ],
  closing: {
    headline: "Start with day one.",
    text: "It’s an hour, it’s free, and you’ll know more at the end of it either way.",
    image: "cooking",
  },
};
