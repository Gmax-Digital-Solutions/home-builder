import type { PaletteId } from "./palettes";

/**
 * START HERE. Everything that changes from one builder to the next.
 * The wording of each page lives in src/content, photos in src/config/images.ts,
 * and colours in src/config/palettes.ts.
 */
export const site = {
  name: "Chalkline",
  description:
    "New homes and remodels around Tampa Bay, Florida. The price, the date and your crew’s names, in writing before we start.",
  palette: "chalk" as PaletteId,

  /** Gliding mouse-wheel scroll. Set to false for the browser's own. */
  smoothScroll: true,

  /* Sample contact details. The 555-01xx numbers are reserved for fiction. */
  contact: {
    phone: "(813) 555-0142",
    email: "hello@example.com",
    street: "100 Sample Street",
    city: "Tampa",
    state: "Florida",
    /** When somebody answers the phone. */
    hours: "7 to 5, weekdays",
  },
  /** Used in "New homes and remodels around …". */
  area: "Tampa Bay",
  /** Offered in the site visit form. The last one is for everywhere else. */
  towns: ["Tampa", "St. Petersburg", "Clearwater", "Dunedin", "Safety Harbor", "somewhere nearby"],

  /** Fill these in before going live. Florida requires the license number in advertising. */
  license: "[LICENSE NUMBER]",
  insurer: "[INSURER]",
  licenseLookup: "https://www.myfloridalicense.com",

  /** Typed once here, and used in every sentence that mentions a price. */
  prices: {
    newHomePerSquareFoot: 310,
    wholeHouseFrom: 220_000,
    kitchenFrom: 68_000,
    bathroomFrom: 34_000,
  },

  /**
   * Already use Calendly, Buildertrend or similar? Paste the link here and every
   * "Plan a site visit" button goes there instead of the built-in form.
   */
  visitUrl: "",
  visitLabel: "Plan a site visit",

  /** Shown across the top of the page. */
  nav: [
    { label: "Our work", href: "/work" },
    { label: "What we build", href: "/build" },
    { label: "How it goes", href: "/process" },
    { label: "About", href: "/about" },
  ],
  /** Also in the phone menu and the footer. */
  moreNav: [{ label: "After the keys", href: "/after" }],

  /** Who built it. Used by the demo notes and the "Make it yours" panel. */
  agency: { name: "GMAX", url: "https://gmaxdigitals.com" },
};

export const visitHref = site.visitUrl || "/visit";
export const phoneHref = `tel:+1${site.contact.phone.replace(/\D/g, "")}`;
export const emailHref = `mailto:${site.contact.email}`;
export const dollars = (n: number) => `$${n.toLocaleString("en-US")}`;
