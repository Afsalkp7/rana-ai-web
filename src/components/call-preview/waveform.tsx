import type { Speaker, WaveformBars } from "@/content/types";
import type { CallTimeline } from "./timeline";

const sizes = {
  wide: { width: 640, height: 56, step: 10, bar: 4, gap: 64, pause: [16, 52], line: 12, dot: 3 },
  compact: { width: 310, height: 44, step: 7, bar: 3, gap: 35, pause: [9, 29], line: 9, dot: 2.5 },
} as const;

const fills = {
  rana: "fill-waveform-rana",
  caller: "fill-waveform-caller",
};

export function Waveform({
  bars,
  speakers,
  timeline,
  label,
  size,
  className,
}: {
  bars: WaveformBars;
  speakers: [Speaker, Speaker];
  timeline: CallTimeline;
  label: string;
  size: keyof typeof sizes;
  className: string;
}) {
  const { width, height, step, bar, gap, pause, line, dot } = sizes[size];
  const middle = height / 2;
  const firstEnd = bar + step * (bars.first.length - 1);
  const secondStart = firstEnd + gap;
  const secondEnd = secondStart + step * (bars.second.length - 1);

  const groups = [
    { heights: bars.first, x: bar, speaker: speakers[0], beat: timeline.turns[0] },
    { heights: bars.second, x: secondStart, speaker: speakers[1], beat: timeline.turns[1] },
  ];

  return (
    <svg viewBox={`0 0 ${width} ${height}`} role="img" aria-label={label} className={className}>
      {groups.map(({ heights, x, speaker, beat }) => (
        <g key={speaker.role} className={fills[speaker.role]}>
          {heights.map((barHeight, index) => (
            <rect
              key={index}
              x={x + step * index}
              y={middle - barHeight / 2}
              width={bar}
              height={barHeight}
              rx={bar / 2}
              className="call-bar"
              style={{
                animationDelay: `${Math.round(beat.start + (beat.duration * index) / heights.length)}ms`,
              }}
            />
          ))}
        </g>
      ))}

      <line
        x1={firstEnd + pause[0]}
        x2={firstEnd + pause[1]}
        y1={middle}
        y2={middle}
        strokeWidth={2}
        strokeDasharray="4 4"
        className="stroke-divider"
      />

      <g className="call-reveal" style={{ animationDelay: `${timeline.connector}ms` }}>
        <line
          x1={secondEnd + line}
          x2={width - 4}
          y1={middle}
          y2={middle}
          strokeWidth={1.5}
          className="stroke-waveform-rana"
        />
        <circle cx={width - 6} cy={middle} r={dot} className="fill-waveform-rana" />
      </g>
    </svg>
  );
}
