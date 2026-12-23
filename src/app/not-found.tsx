import Link from "next/link";
import { PageIntro } from "@/components/ui/page-intro";

export default function NotFound() {
  return (
    <>
      <PageIntro className="max-w-[8em] text-page">There’s no wall here.</PageIntro>
      <section className="px-gutter pt-[clamp(24px,3vw,44px)] pb-far">
        <p className="mb-8 max-w-[28em]">
          The link may be old, or the page has moved. Everything else is where you left it.
        </p>
        <Link href="/" className="press px-7 py-[17px]">
          Go to the home page
        </Link>
      </section>
    </>
  );
}
