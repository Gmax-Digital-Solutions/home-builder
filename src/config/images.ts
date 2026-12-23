/**
 * Every photo on the site. To swap one, put the new file in public/images and change
 * `src`, then update `alt` to describe what is in it. `focus` is the point that stays
 * in view when the photo is cropped (across, then down). Credits are in CREDITS.md.
 */
export type SitePhoto = { src: string; alt: string; focus: string };

export const images = {
  terrace: {
    src: "/images/terrace.jpg",
    alt: "A covered terrace with a cedar ceiling, open to the living room and a lit pool at dusk",
    focus: "62% 50%",
  },
  cooking: {
    src: "/images/cooking.jpg",
    alt: "A couple laughing while they make dinner in their kitchen",
    focus: "50% 12%",
  },
  frameAbove: {
    src: "/images/frame-above.jpg",
    alt: "A timber house frame seen from above, with roof trusses going on",
    focus: "50% 50%",
  },
  meeting: {
    src: "/images/meeting.jpg",
    alt: "A couple at home listening to a woman with a clipboard",
    focus: "45% 40%",
  },
  longHouse: {
    src: "/images/long-house.jpg",
    alt: "A long white house with a timber front door, deep eaves and potted olive trees",
    focus: "50% 55%",
  },
  longHouseKitchen: {
    src: "/images/long-house-kitchen.jpg",
    alt: "A white and oak kitchen with stools at a long island",
    focus: "45% 60%",
  },
  livingRoom: {
    src: "/images/living-room.jpg",
    alt: "A white living room with windows on two sides and a round iron chandelier",
    focus: "50% 60%",
  },
  breakfastCorner: {
    src: "/images/breakfast-corner.jpg",
    alt: "A round table and black cane chairs beside tall windows",
    focus: "50% 60%",
  },
  bathroom: {
    src: "/images/bathroom.jpg",
    alt: "A pale stone bathroom with a long oak vanity, a freestanding tub and a walk-in glass shower",
    focus: "50% 60%",
  },
  yellowBungalow: {
    src: "/images/yellow-bungalow.jpg",
    alt: "A yellow bungalow with a red front door under a live oak",
    focus: "50% 60%",
  },
  strippedBack: {
    src: "/images/stripped-back.jpg",
    alt: "A house stripped back to its frame, with new studs going in",
    focus: "50% 50%",
  },
  kitchenMidway: {
    src: "/images/kitchen-midway.jpg",
    alt: "A kitchen half finished, with the counters wrapped in plastic",
    focus: "20% 50%",
  },
  threeGables: {
    src: "/images/three-gables.jpg",
    alt: "A cream house with three gables and a covered porch",
    focus: "60% 60%",
  },
  windowKitchen: {
    src: "/images/window-kitchen.jpg",
    alt: "A walnut kitchen with a wide window over the counter",
    focus: "50% 50%",
  },
  poolHouse: {
    src: "/images/pool-house.jpg",
    alt: "A low white pool house with sliding glass doors",
    focus: "40% 50%",
  },
  palms: {
    src: "/images/palms.jpg",
    alt: "A white house with deep porches behind palm trees",
    focus: "80% 50%",
  },
  trusses: {
    src: "/images/trusses.jpg",
    alt: "Timber roof trusses against a blue sky",
    focus: "50% 40%",
  },
  framedRoom: {
    src: "/images/framed-room.jpg",
    alt: "The inside of a house at framing stage, sun coming through the studs",
    focus: "50% 60%",
  },
  plans: {
    src: "/images/plans.jpg",
    alt: "A hand holding a tape measure over a set of floor plans",
    focus: "50% 50%",
  },
  tapeMeasure: {
    src: "/images/tape-measure.jpg",
    alt: "A carpenter’s hand holding a tape measure along a timber",
    focus: "50% 50%",
  },
  pencil: {
    src: "/images/pencil.jpg",
    alt: "A carpenter’s hands marking a length of timber with a pencil, shavings all around",
    focus: "50% 45%",
  },
  archedDoor: {
    src: "/images/arched-door.jpg",
    alt: "A new arched iron door in a freshly plastered wall, the ground outside still bare",
    focus: "50% 50%",
  },
  frontSteps: {
    src: "/images/front-steps.jpg",
    alt: "Three generations of a family sitting on the front steps of their house",
    focus: "50% 60%",
  },
  porch: {
    src: "/images/porch.jpg",
    alt: "Two kids tossing a ball in front of a brick porch while the grown-ups sit and watch",
    focus: "50% 40%",
  },
  afterRain: {
    src: "/images/after-rain.jpg",
    alt: "A Florida street after heavy rain, the road shining and the sky clearing",
    focus: "50% 80%",
  },
} satisfies Record<string, SitePhoto>;

export type ImageKey = keyof typeof images;
