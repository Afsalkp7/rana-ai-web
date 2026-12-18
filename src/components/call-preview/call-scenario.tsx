import type { CallScenario as Scenario, Speaker, Turn } from "@/content/types";
import { HandoffRows } from "./handoff-rows";
import { StreamedText } from "./streamed-text";
import { getTimeline } from "./timeline";
import { Waveform } from "./waveform";

const speakerStyles = {
  rana: { text: "text-primary", dot: "bg-waveform-rana" },
  caller: { text: "text-metadata", dot: "bg-waveform-caller" },
};

/**
 * Waveform, transcript and handoff for one call. Lays itself out from the
 * nearest `@container`, so it fits a narrow column as well as a phone.
 */
export function CallScenario({ call }: { call: Scenario }) {
  const { waveform, turns, handoff } = call;
  const timeline = getTimeline(turns);
  const speakers: [Speaker, Speaker] = [turns[0].speaker, turns[1].speaker];

  return (
    <div className="flex flex-col gap-lg @min-[35rem]:gap-xl">
      <div className="flex flex-col gap-xs @min-[35rem]:gap-sm">
        <div className="flex items-center justify-between">
          {speakers.map((speaker) => (
            <div key={speaker.role} className="flex items-center gap-sm">
              <span
                aria-hidden="true"
                className={`size-2 rounded-full ${speakerStyles[speaker.role].dot}`}
              />
              <SpeakerLabel speaker={speaker} />
            </div>
          ))}
        </div>

        <div className="rounded-sm border-y border-divider bg-canvas px-sm py-xs @min-[35rem]:px-md @min-[35rem]:py-sm">
          <Waveform
            size="compact"
            bars={waveform.compact}
            speakers={speakers}
            timeline={timeline}
            label={waveform.label}
            className="block h-11 w-full @min-[35rem]:hidden"
          />
          <Waveform
            size="wide"
            bars={waveform.wide}
            speakers={speakers}
            timeline={timeline}
            label={waveform.label}
            className="hidden h-14 w-full @min-[35rem]:block"
          />
        </div>
      </div>

      <div className="grid items-start gap-md @min-[35rem]:grid-cols-[7fr_5fr] @min-[35rem]:gap-xl">
        <div className="flex min-w-0 flex-col gap-md @min-[35rem]:gap-lg">
          <TranscriptTurn turn={turns[0]} {...timeline.turns[0]} />
          <hr className="border-divider" />
          <TranscriptTurn turn={turns[1]} {...timeline.turns[1]} />
        </div>

        <div className="min-w-0">
          <div
            aria-hidden="true"
            className="call-connector ml-lg h-5 w-px bg-waveform-rana @min-[35rem]:mr-xl @min-[35rem]:ml-auto @min-[35rem]:h-6"
            style={{ animationDelay: `${timeline.connector}ms` }}
          />
          <HandoffCard handoff={handoff} delay={timeline.handoff} />
        </div>
      </div>
    </div>
  );
}

function SpeakerLabel({ speaker }: { speaker: Speaker }) {
  return (
    <span
      className={`font-mono text-mono-sm uppercase ${speakerStyles[speaker.role].text}`}
    >
      {speaker.label}
    </span>
  );
}

function TranscriptTurn({
  turn,
  start,
  duration,
}: {
  turn: Turn;
  start: number;
  duration: number;
}) {
  return (
    <div className="flex flex-col gap-xs">
      <div
        className="call-reveal flex items-center gap-sm"
        style={{ animationDelay: `${start}ms` }}
      >
        <SpeakerLabel speaker={turn.speaker} />
        <span className="font-mono text-mono-sm text-metadata tabular-nums">
          {turn.time}
        </span>
      </div>
      <p
        lang={turn.lang}
        className={
          turn.lang
            ? `text-malayalam-md @min-[35rem]:text-malayalam-lg ${turn.lang === "ml" ? "font-malayalam" : ""}`
            : "text-body-md"
        }
      >
        <StreamedText text={turn.text} start={start} duration={duration} />
      </p>
      {turn.translation && (
        <p className="text-body-sm text-body">
          <StreamedText
            text={turn.translation}
            start={start}
            duration={duration}
          />
        </p>
      )}
    </div>
  );
}

function HandoffCard({
  handoff,
  delay,
}: {
  handoff: Scenario["handoff"];
  delay: number;
}) {
  return (
    <article
      className="call-reveal rounded-md border border-divider bg-surface p-md @min-[35rem]:p-lg"
      style={{ animationDelay: `${delay}ms` }}
    >
      <header className="mb-sm flex flex-wrap items-center justify-between gap-sm border-b border-divider pb-sm @min-[35rem]:mb-md">
        <h3 className="text-headline-sm">{handoff.title}</h3>
        <span className="font-mono text-mono-sm uppercase text-outcome-accent">
          Handoff
        </span>
      </header>
      <HandoffRows rows={handoff.rows} />
    </article>
  );
}
