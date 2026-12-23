import { site } from "@/config/site";

/** Sample wording. Have a lawyer check it before a real site goes live. */
export const privacy = {
  headline: "What we do with your details.",
  sections: [
    {
      title: "What we ask for",
      text: "Your name, a way to reach you, and what you’re thinking of building. That’s all the form takes.",
    },
    {
      title: "What we use it for",
      text: "To plan your visit and price your job. We don’t sell it, and we don’t pass it to anyone who isn’t working on your house.",
    },
    {
      title: "Photos of your home",
      text: "The wall photos are yours. We only show your house to other people if you’ve said yes in writing, and you can change your mind.",
    },
    {
      title: "How long we keep it",
      text: "If we don’t work together, we delete your details after a year. If we do, we keep the house file for as long as we stand behind the work.",
    },
    {
      title: "Ask us",
      text: `Write to ${site.contact.email} to see, correct or delete what we hold.`,
    },
  ],
  /** Only shown on the demo. */
  demoNote: {
    title: "About this page",
    text: "This is sample text for a demo site. A real builder should have their own policy checked by a lawyer.",
  },
};
