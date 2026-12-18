const heights = [
  14, 26, 40, 22, 52, 34, 18, 44, 60, 30, 16, 36, 48, 24, 10, 32, 56, 28, 20, 42,
  24, 12, 38, 18, 8, 22, 46, 30, 54, 20,
];
const STEP = 12;
const HEIGHT = 72;

/** Decorative, unmoving waveform that repeats across any width. */
export function StaticWaveform({ className }: { className: string }) {
  return (
    <svg
      aria-hidden="true"
      width="100%"
      height={HEIGHT}
      className={className}
    >
      <defs>
        <pattern
          id="closing-waveform"
          width={heights.length * STEP}
          height={HEIGHT}
          patternUnits="userSpaceOnUse"
        >
          {heights.map((height, index) => (
            <rect
              key={index}
              x={index * STEP + 4}
              y={(HEIGHT - height) / 2}
              width={3}
              height={height}
              rx={1.5}
              fill="currentColor"
            />
          ))}
        </pattern>
      </defs>
      <rect width="100%" height={HEIGHT} fill="url(#closing-waveform)" />
    </svg>
  );
}
