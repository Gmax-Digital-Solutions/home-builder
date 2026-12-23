"use server";

import { Resend } from "resend";
import { isDemo } from "@/config/env";
import { site } from "@/config/site";
import { visitSchema, type VisitInput, type VisitResult } from "@/lib/visit";

const callUs = `We couldn’t send that. Please call us on ${site.contact.phone}.`;

export async function requestVisit(input: VisitInput & { website?: string }): Promise<VisitResult> {
  // A hidden field that people never see. Only bots fill it in.
  if (input?.website) return { ok: true };

  const parsed = visitSchema.safeParse(input);
  if (!parsed.success) {
    const [issue] = parsed.error.issues;
    return { ok: false, field: String(issue.path[0] ?? ""), message: issue.message };
  }
  if (isDemo) return { ok: true };

  const { RESEND_API_KEY, RESEND_FROM_EMAIL, VISIT_NOTIFICATION_EMAIL } = process.env;
  if (!RESEND_API_KEY || !RESEND_FROM_EMAIL || !VISIT_NOTIFICATION_EMAIL) {
    console.error("Site visit email isn’t set up. See .env.example.");
    return { ok: false, message: callUs };
  }

  const v = parsed.data;
  try {
    const { error } = await new Resend(RESEND_API_KEY).emails.send({
      from: RESEND_FROM_EMAIL,
      to: VISIT_NOTIFICATION_EMAIL,
      subject: `Site visit: ${v.what} in ${v.where}`,
      replyTo: v.reach.includes("@") ? v.reach : undefined,
      text: [
        `Name: ${v.name}`,
        `Phone or email: ${v.reach}`,
        `Has: ${v.what}`,
        `Where: ${v.where}`,
        `Wants to start: ${v.when}`,
      ].join("\n"),
    });
    if (error) throw new Error(error.message);
    return { ok: true };
  } catch (error) {
    console.error("Site visit email failed:", error instanceof Error ? error.message : "unknown");
    return { ok: false, message: callUs };
  }
}
