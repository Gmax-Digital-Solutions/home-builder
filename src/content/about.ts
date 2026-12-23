import type { ImageKey } from "@/config/images";
import { site } from "@/config/site";

export const about = {
  headline: "We still use the string.",
  image: "pencil" as ImageKey,
  statement: "A chalk line costs about ten dollars. It’s the most honest tool on the site.",
  story: [
    "You stretch it, pull it, let go. Now there’s a straight blue line on the floor, and everybody can see whether the wall is on it or not.",
    "We run the business that way. The price, the date and the list of who’s coming are drawn out where you can see them, before anyone picks up a saw.",
  ],
  rolesTitle: "Who you’ll meet",
  /** Swap these for real people, with names, when you have them. */
  roles: [
    {
      name: "Your estimator",
      text: "Walks the lot or the house, measures it and prices it. Stays on your job until the slab is poured or the walls are open.",
    },
    {
      name: "Your site lead",
      text: "There every day, from the first morning to the last. Sends the Friday note. You’ll have their cell number.",
    },
    {
      name: "The carpenters",
      text: "On our payroll, not picked up for the week. The same crew frames your walls and hangs your doors.",
    },
    {
      name: "The office",
      text: "Permits, payments and phone calls. When you ring, a person answers.",
    },
  ],
  no: {
    headline: "What we say no to",
    image: "archedDoor" as ImageKey,
    items: [
      "More than four houses at once",
      "Starting before the drawings are finished",
      "A low price we’d have to make up later",
      `Jobs more than an hour from ${site.contact.city}`,
    ],
  },
  proof: [
    {
      title: "Licensed",
      text: `Florida certified building contractor ${site.license}. Look us up, and look up anyone else you’re talking to.`,
    },
    {
      title: "Insured",
      text: `General liability and workers’ compensation with ${site.insurer}. Ask, and the certificate comes to you straight from them.`,
    },
    {
      title: "Answerable",
      text: "We’ll give you three phone numbers: someone we finished with last month, last year, and five years ago.",
    },
  ],
  closing: {
    headline: "Come and see one.",
    text: "There’s always a house half built. Put on a hard hat and look at how we leave a site on a Friday.",
    image: "frontSteps" as ImageKey,
  },
};
