import { z } from "zod";
import { whatOptions, whenOptions } from "@/content/visit";

const isEmail = (v: string) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v);
const isPhone = (v: string) => /^[\d\s().+-]+$/.test(v) && /^1?\d{10}$/.test(v.replace(/\D/g, ""));

/** Used by the form's server action. Messages are shown to the visitor as written. */
export const visitSchema = z.object({
  what: z.enum(whatOptions, "Choose what you have."),
  where: z.string().trim().min(1, "Choose where it is.").max(40, "Choose where it is."),
  when: z.enum(whenOptions, "Choose when you’d like to start."),
  name: z
    .string()
    .trim()
    .min(1, "Add your name so we know who to ask for.")
    .max(80, "That name is too long."),
  reach: z
    .string()
    .trim()
    .max(120, "That’s too long. Add one email or phone number.")
    .refine((v) => isEmail(v) || isPhone(v), "Add an email, or a phone number with the area code."),
});

export type VisitInput = z.input<typeof visitSchema>;
export type VisitResult = { ok: true } | { ok: false; field?: string; message: string };
