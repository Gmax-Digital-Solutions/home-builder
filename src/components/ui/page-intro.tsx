import { Snap } from "@/components/motion/snap";

type Props = {
  children: React.ReactNode;
  /** Short text beside the headline. */
  aside?: React.ReactNode;
  /** Keep the headline narrow enough for the text beside it. */
  className?: string;
  above?: React.ReactNode;
};

/** The headline at the top of a page, and the chalk line under it. */
export function PageIntro({ children, aside, className = "max-w-[10em] text-page", above }: Props) {
  return (
    <>
      <section className="px-gutter pt-near">
        {above}
        <div className="flex flex-wrap items-end justify-between gap-x-10 gap-y-7">
          <h1 data-m="fade" className={className}>
            {children}
          </h1>
          {aside && (
            <div data-m="fade" data-d="140" className="max-w-[320px] flex-[1_1_220px] pb-3.5">
              {aside}
            </div>
          )}
        </div>
      </section>
      <Snap />
    </>
  );
}
