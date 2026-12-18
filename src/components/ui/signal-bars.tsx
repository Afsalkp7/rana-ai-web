/** Decorative pulsing voice signal. `heights` are in pixels. */
export function SignalBars({
  heights,
  thin = false,
}: {
  heights: number[];
  thin?: boolean;
}) {
  return (
    <span aria-hidden="true" className="inline-flex shrink-0 items-center gap-xs">
      {heights.map((height, index) => (
        <span
          key={index}
          className={`loop-bar rounded-sm bg-waveform-rana ${thin ? "w-0.5" : "w-1"}`}
          style={{ height, animationDelay: `${index * 180}ms` }}
        />
      ))}
    </span>
  );
}
