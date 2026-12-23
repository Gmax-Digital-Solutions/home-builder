/**
 * Colour sets. Pick one in site.ts, or copy a block here and change the values.
 * `npm test` checks that every pairing the site uses stays readable (WCAG AA).
 */
export type Palette = {
  label: string;
  /** The brand colour: text, lines and the solid sections. */
  ink: string;
  /** Link hover. */
  night: string;
  /** Palest tint, for quiet sections. */
  primer: string;
  /** Raw timber. Only on things you can press or drag. */
  pine: string;
  pineHover: string;
  /** Supporting text on white or primer. */
  slate: string;
  /** Supporting text on ink. */
  sky: string;
  /** Hairlines only, never text. */
  rule: string;
  /** Large room names that aren't chosen. */
  idle: string;
};

const sets = {
  chalk: {
    label: "Chalk",
    ink: "#1B2F9B",
    night: "#0E1A52",
    primer: "#EDF1F6",
    pine: "#F0B463",
    pineHover: "#F7CB8C",
    slate: "#46558F",
    sky: "#C9D3F5",
    rule: "#A9B7EF",
    idle: "#6B78AE",
  },
  cypress: {
    label: "Cypress",
    ink: "#1C4A3A",
    night: "#0F2C22",
    primer: "#ECF2EE",
    pine: "#F0BE63",
    pineHover: "#F7D38E",
    slate: "#456558",
    sky: "#C4DDD0",
    rule: "#A2C5B4",
    idle: "#5E8170",
  },
  clay: {
    label: "Clay",
    ink: "#7A2B1D",
    night: "#4F180E",
    primer: "#F6EFEB",
    pine: "#F2BE70",
    pineHover: "#F8D49B",
    slate: "#7F4C40",
    sky: "#F3D5CA",
    rule: "#DDB1A3",
    idle: "#A0695C",
  },
  iron: {
    label: "Iron",
    ink: "#22323D",
    night: "#111B22",
    primer: "#EDF1F3",
    pine: "#F3A95F",
    pineHover: "#F9C48D",
    slate: "#4E5F6B",
    sky: "#CBD7DF",
    rule: "#AEBFCA",
    idle: "#6C7D89",
  },
} satisfies Record<string, Palette>;

export type PaletteId = keyof typeof sets;
export const palettes: Record<PaletteId, Palette> = sets;
export const paletteIds = Object.keys(sets) as PaletteId[];

const block = (selector: string, palette: Palette) =>
  `${selector}{${Object.entries(palette)
    .filter(([key]) => key !== "label")
    .map(([key, value]) => `--c-${key}:${value}`)
    .join(";")}}`;

/** CSS for the page head: the chosen set, plus the others when the demo panel can switch. */
export function paletteCss(active: PaletteId, includeAll: boolean) {
  const css = [block(":root", palettes[active])];
  if (includeAll)
    css.push(...paletteIds.map((id) => block(`:root[data-palette="${id}"]`, palettes[id])));
  return css.join("");
}
