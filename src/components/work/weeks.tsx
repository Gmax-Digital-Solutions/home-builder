/** Two lines to the same scale: the weeks we said, and the weeks it took. */
export function Weeks({ said, took }: { said: number; took: number }) {
  const row = "flex items-center gap-3.5 text-small whitespace-nowrap";
  // 1.1% a week leaves room for the label beside the longest line.
  const width = (weeks: number) => ({ width: `${weeks * 1.1}%` });
  return (
    <div className="flex max-w-[620px] flex-col gap-1">
      <p className={row}>
        <span
          aria-hidden="true"
          data-m="draw"
          className="h-0.5 origin-left bg-ink"
          style={width(said)}
        />
        said {said} weeks
      </p>
      <p className={`${row} font-semibold`}>
        <span
          aria-hidden="true"
          data-m="draw"
          data-d="200"
          className="h-2 origin-left bg-ink"
          style={width(took)}
        />
        took {took}
      </p>
    </div>
  );
}
