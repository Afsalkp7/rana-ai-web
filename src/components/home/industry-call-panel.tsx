import { HandoffRows } from "@/components/call-preview/handoff-rows";
import { StreamedText } from "@/components/call-preview/streamed-text";
import {
  getTimeline,
  type CallTimeline,
} from "@/components/call-preview/timeline";
import type { IndustryCall } from "@/content/industry-calls";

/** A compact version of the hero's call ribbon. */
export function IndustryCallPanel({ call }: { call: IndustryCall }) {
  const { tag, lang, turns, callerLabel, outcome, summary } = call;
  const timeline = getTimeline(turns);

  return (
    <div className="flex flex-col gap-lg">
      <p className="flex flex-wrap gap-x-md font-mono text-mono-sm">
        <span className="uppercase text-metadata">Example</span>
        <span>{tag}</span>
      </p>

      <TurnWaveform turns={turns} timeline={timeline} />

      <div className="grid items-start gap-lg lg:grid-cols-[2fr_1fr] lg:gap-2xl">
        <ol className="grid gap-md md:grid-cols-2 md:gap-x-xl md:gap-y-lg">
          {turns.map(({ speaker, text, translation }, index) => (
            <li key={index} className="flex flex-col gap-xs">
              <p
                style={{ animationDelay: `${timeline.turns[index].start}ms` }}
                className={`call-reveal font-mono text-mono-sm uppercase ${speaker === "rana" ? "text-primary" : "text-metadata"}`}
              >
                {speaker === "rana" ? "RANA" : callerLabel}
              </p>
              <p lang={lang} className="text-body-md text-pretty">
                <StreamedText text={text} {...timeline.turns[index]} />
              </p>
              {translation && (
                <p className="text-body-sm text-pretty text-body">
                  <span
                    style={{
                      animationDelay: `${timeline.turns[index].start}ms`,
                    }}
                    className="call-reveal block font-mono text-mono-sm text-metadata"
                  >
                    Translation: example
                  </span>
                  <StreamedText
                    text={`“${translation}”`}
                    {...timeline.turns[index]}
                  />
                </p>
              )}
            </li>
          ))}
        </ol>

        <article
          style={{ animationDelay: `${timeline.handoff}ms` }}
          className="call-reveal rounded-md border border-divider p-md sm:p-lg"
        >
          <header className="mb-md flex flex-wrap items-center justify-between gap-sm border-b border-divider pb-sm">
            <h3 className="text-headline-sm">{outcome}</h3>
            <span className="font-mono text-mono-sm uppercase text-outcome-accent">
              Handoff
            </span>
          </header>
          <HandoffRows rows={summary} />
        </article>
      </div>
    </div>
  );
}

const BAR_COUNT = 112;
const barHeights = [35, 60, 90, 50, 100, 70, 40, 80, 55, 95, 45, 75, 30];

/** Bars coloured by who is speaking, each turn as wide as its text is long. */
function TurnWaveform({
  turns,
  timeline,
}: {
  turns: IndustryCall["turns"];
  timeline: CallTimeline;
}) {
  const total = turns.reduce((sum, { text }) => sum + text.length, 0);

  return (
    <div
      aria-hidden="true"
      className="flex h-11 items-center gap-md rounded-sm lg:gap-xl border-y border-divider bg-canvas px-sm sm:px-md"
    >
      {turns.map(({ speaker, text }, turnIndex) => {
        const { start, duration } = timeline.turns[turnIndex];
        const count = Math.max(6, Math.round((BAR_COUNT * text.length) / total));
        return (
          <div
            key={turnIndex}
            className="flex h-7 min-w-0 items-center justify-between"
            style={{ flexGrow: count, flexBasis: 0 }}
          >
            {Array.from({ length: count }, (_, index) => (
              <span
                key={index}
                className={`call-bar w-0.5 rounded-full max-sm:odd:hidden sm:w-[3px] ${speaker === "rana" ? "bg-waveform-rana" : "bg-waveform-caller"}`}
                style={{
                  height: `${barHeights[(index + turnIndex * 4) % barHeights.length]}%`,
                  animationDelay: `${Math.round(start + (duration * index) / count)}ms`,
                }}
              />
            ))}
          </div>
        );
      })}
    </div>
  );
}
