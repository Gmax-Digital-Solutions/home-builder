import Link from "next/link";
import { site, visitHref } from "@/config/site";

/** The one button that matters. Its label and address are set in src/config/site.ts. */
export function VisitLink() {
  return (
    <Link href={visitHref} className="press px-7 py-[17px]">
      {site.visitLabel}
    </Link>
  );
}
