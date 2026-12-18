"use client";

import type { ReactNode } from "react";
import { splitWords, WORD_INTERVAL } from "@/components/call-preview/timeline";
import { Icon } from "@/components/ui/icon";
import {
  capturedNotes,
  exampleSummary,
  leadChannels,
  steps,
  storyTurns,
  summaryChannels,
} from "@/content/home";
import { useStory } from "./use-story";

/** Length of each beat, in ms. Beat 0 clears the stage; the last one holds. */
const BEATS = [700, 1600, 2600, 2400, 1800, 900, 900, 1100, 1200, 3800];

/** The beat on which each part of the story appears. */
const cues = {
  inputs: 1,
  turns: [2, 3, 4],
  notes: [5, 6, 7],
  summary: 8,
  channels: 9,
};

/** First and last beat of each step. */
const stepBeats = [
  [2, 4],
  [5, 7],
  [8, 9],
];

const barHeights = [
  30, 55, 80, 45, 95, 60, 35, 75, 100, 50, 30, 65, 85, 45, 70, 90, 40, 60, 100,
  55, 35, 80, 50, 30,
];

export function CallStory() {
  const { ref, beat, isRunning, isPaused, togglePaused } =
    useStory<HTMLDivElement>(BEATS);

  const panels = [
    <CallPanel key="call" beat={beat} isRunning={isRunning} />,
    <NotesPanel key="notes" beat={beat} />,
    <SummaryPanel key="summary" beat={beat} />,
  ];

  return (
    <div ref={ref} className="flex flex-col gap-lg">
      <div className="flex flex-col gap-2xl xl:grid xl:grid-cols-[176px_1fr_1fr_1fr] xl:grid-rows-[auto_1fr] xl:gap-x-lg xl:gap-y-lg">
        <LeadInputs beat={beat} />
        <ol className="grid gap-2xl lg:grid-cols-3 lg:grid-rows-[auto_1fr] lg:gap-x-lg lg:gap-y-lg xl:col-span-3 xl:row-span-2 xl:grid-cols-subgrid xl:grid-rows-subgrid">
          {steps.map(({ title, body }, index) => {
            const [first, last] = stepBeats[index];
            const isActive = beat >= first && beat <= last;
            const progress = Math.min(
              Math.max((beat - first + 1) / (last - first + 1), 0),
              1,
            );
            return (
              <li
                key={title}
                className="flex min-w-0 flex-col gap-lg lg:row-span-2 lg:grid lg:grid-rows-subgrid"
              >
                <div>
                  <ProgressLine
                    progress={progress}
                    duration={isActive ? BEATS[beat] : 300}
                  />
                  <div className="mt-md flex items-center gap-sm">
                    <span className="font-mono text-mono-sm text-primary tabular-nums">
                      0{index + 1}
                    </span>
                    <h3 className="text-headline-sm">{title}</h3>
                  </div>
                  <p className="mt-xs text-body-md text-pretty text-body">{body}</p>
                </div>
                <div
                  className={`rounded-md border bg-surface p-md transition-[border-color,translate] duration-500 sm:p-lg ${
                    isActive
                      ? "-translate-y-1 border-waveform-rana"
                      : "border-divider"
                  }`}
                >
                  {panels[index]}
                </div>
              </li>
            );
          })}
        </ol>
      </div>

      <button
        type="button"
        onClick={togglePaused}
        className="inline-flex cursor-pointer items-center gap-xs self-end rounded-control py-xs text-label-md text-metadata transition-colors hover:text-headlines motion-reduce:hidden"
      >
        <Icon name={isPaused ? "play" : "pause"} className="size-4!" />
        {isPaused ? "Play animation" : "Pause animation"}
      </button>
    </div>
  );
}

function ProgressLine({
  progress,
  duration,
}: {
  progress: number;
  duration: number;
}) {
  return (
    <div aria-hidden="true" className="h-0.5 bg-divider">
      <div
        className="h-full origin-left bg-waveform-rana transition-transform ease-linear"
        style={{
          transform: `scaleX(${progress})`,
          transitionDuration: `${duration}ms`,
        }}
      />
    </div>
  );
}

/** The channels that feed the flow. Always readable; the light-up is extra. */
function LeadInputs({ beat }: { beat: number }) {
  const isLit = beat >= cues.inputs;

  return (
    <div className="flex flex-col gap-md xl:row-span-2 xl:grid xl:grid-rows-subgrid xl:gap-lg">
      <div>
        <ProgressLine
          progress={isLit ? 1 : 0}
          duration={beat === cues.inputs ? BEATS[cues.inputs] : 300}
        />
        <h3 className="mt-md text-headline-sm">Leads come in</h3>
        <p className="mt-xs text-body-md text-pretty text-body">
          From any of five channels.
        </p>
      </div>
      <ul className="flex flex-wrap gap-sm xl:flex-col xl:flex-nowrap">
        {leadChannels.map((channel, index) => (
          <li
            key={channel}
            className={`flex items-center gap-sm rounded-control border px-md py-sm text-label-md text-headlines transition-colors duration-500 ${
              isLit ? "border-waveform-rana bg-primary-tint" : "border-divider bg-surface"
            }`}
            style={{ transitionDelay: `${isLit ? index * 200 : 0}ms` }}
          >
            <span
              aria-hidden="true"
              className={`size-2 rounded-full transition-colors duration-500 ${isLit ? "bg-waveform-rana" : "bg-waveform-caller"}`}
              style={{ transitionDelay: "inherit" }}
            />
            {channel}
          </li>
        ))}
      </ul>
    </div>
  );
}

function PanelHeader({ label, status }: { label: string; status: ReactNode }) {
  return (
    <div className="mb-md flex items-center justify-between gap-sm border-b border-divider pb-sm font-mono text-mono-sm uppercase text-metadata">
      <span>{label}</span>
      {status}
    </div>
  );
}

function CallPanel({ beat, isRunning }: { beat: number; isRunning: boolean }) {
  const speaker = storyTurns[cues.turns.indexOf(beat)]?.speaker;

  return (
    <>
      <PanelHeader
        label="Example call"
        status={
          <span className={speaker ? "text-primary" : undefined}>
            {speaker ? "On call" : beat < cues.turns[0] ? "Ringing" : "Call ended"}
          </span>
        }
      />
      <div
        aria-hidden="true"
        className={`mb-md flex h-10 items-center justify-between rounded-sm bg-canvas px-sm transition-colors duration-300 ${
          speaker === "rana" ? "text-waveform-rana" : "text-waveform-caller"
        }`}
      >
        {barHeights.map((height, index) => (
          // The wrapper settles the bar when nobody speaks; the bar itself pulses.
          <span
            key={index}
            className="flex h-8 w-[3px] items-center transition-transform duration-500"
            style={{ transform: `scaleY(${speaker ? 1 : 0.2})` }}
          >
            <span
              className="loop-bar w-full rounded-full bg-current"
              style={{
                height: `${height}%`,
                animationDelay: `${-((index * 170) % 1100)}ms`,
                animationPlayState: isRunning ? "running" : "paused",
              }}
            />
          </span>
        ))}
      </div>
      <div className="flex flex-col gap-sm">
        {storyTurns.map((turn, index) => {
          const isRana = turn.speaker === "rana";
          const isOn = beat >= cues.turns[index];
          return (
            <div
              key={index}
              className={`max-w-[88%] rounded-md px-md py-sm transition-[opacity,translate] duration-500 ease-panel-switch ${
                isRana ? "self-end bg-primary-tint" : "self-start bg-surface-subtle"
              } ${isOn ? "" : "translate-y-2 opacity-0"}`}
            >
              <p
                className={`font-mono text-mono-sm uppercase ${isRana ? "text-primary" : "text-metadata"}`}
              >
                {isRana ? "RANA" : "Caller"}
              </p>
              <p className="text-body-sm">
                {turn.parts.map((part, partIndex) =>
                  typeof part === "string" ? (
                    <SpokenWords
                      key={partIndex}
                      text={part}
                      offset={wordsBefore(turn.parts, partIndex)}
                      isOn={isOn}
                    />
                  ) : (
                    <Highlight key={partIndex} isOn={beat >= cues.notes[part.note]}>
                      <SpokenWords
                        text={part.text}
                        offset={wordsBefore(turn.parts, partIndex)}
                        isOn={isOn}
                      />
                    </Highlight>
                  ),
                )}
              </p>
            </div>
          );
        })}
      </div>
    </>
  );
}

type TurnParts = (typeof storyTurns)[number]["parts"];

/** How many words of a turn are spoken before the given part. */
function wordsBefore(parts: TurnParts, partIndex: number) {
  return parts
    .slice(0, partIndex)
    .reduce(
      (count, part) =>
        count + splitWords(typeof part === "string" ? part : part.text).length,
      0,
    );
}

/** Words that appear one after another once the turn starts. */
function SpokenWords({
  text,
  offset,
  isOn,
}: {
  text: string;
  offset: number;
  isOn: boolean;
}) {
  // Keeps the spaces, which join this part to its neighbours.
  const words = text.match(/\S+\s*/g) ?? [];
  return words.map((word, index) => (
    <span
      key={index}
      className={`transition-opacity duration-200 ${isOn ? "" : "opacity-0"}`}
      style={{
        transitionDelay: `${isOn ? 250 + (offset + index) * WORD_INTERVAL : 0}ms`,
      }}
    >
      {word}
    </span>
  ));
}

/** Marks the words that RANA turns into a note. */
function Highlight({ isOn, children }: { isOn: boolean; children: ReactNode }) {
  return (
    <span
      className={`rounded-sm box-decoration-clone -mx-0.5 px-0.5 transition-colors duration-500 ${
        isOn ? "bg-waveform-rana/25" : ""
      }`}
    >
      {children}
    </span>
  );
}

function NotesPanel({ beat }: { beat: number }) {
  const count = cues.notes.filter((cue) => beat >= cue).length;

  return (
    <>
      <PanelHeader
        label="Call notes"
        status={
          <span className="tabular-nums">
            {count}/{capturedNotes.length}
          </span>
        }
      />
      <dl className="flex flex-col gap-md">
        {capturedNotes.map(({ label, value }, index) => {
          const isOn = beat >= cues.notes[index];
          return (
            <div key={label} className="flex items-center justify-between gap-md">
              <div className="min-w-0 flex-1">
                <dt className="font-mono text-mono-sm text-metadata">{label}</dt>
                <PendingValue isOn={isOn}>{value}</PendingValue>
              </div>
              <span
                aria-hidden="true"
                className={`flex size-6 items-center justify-center rounded-full bg-primary-tint text-primary transition-[opacity,scale] duration-300 ${
                  isOn ? "" : "scale-50 opacity-0"
                }`}
              >
                <Icon name="check" className="size-4!" />
              </span>
            </div>
          );
        })}
      </dl>
    </>
  );
}

function SummaryPanel({ beat }: { beat: number }) {
  const hasSummary = beat >= cues.summary;
  const hasChannels = beat >= cues.channels;

  return (
    <>
      <PanelHeader
        label="Example"
        status={
          <span
            className={`text-primary transition-opacity duration-500 ${hasSummary ? "" : "opacity-0"}`}
          >
            Callback
          </span>
        }
      />
      <dl className="flex flex-col gap-md">
        {exampleSummary.map(({ label, value, isNextStep }, index) => (
          <div key={label}>
            <dt className="font-mono text-mono-sm text-metadata">{label}</dt>
            <PendingValue
              isOn={hasSummary}
              delay={index * 150}
              className={isNextStep ? "text-outcome-accent" : ""}
            >
              {value}
            </PendingValue>
          </div>
        ))}
      </dl>
      <div className="mt-md border-t border-divider pt-md">
        <p className="text-body-sm text-metadata">Summaries can be sent to</p>
        <ul className="mt-sm flex flex-wrap gap-xs">
          {summaryChannels.map((channel, index) => (
            <li
              key={channel}
              className={`rounded-control border px-sm py-xs text-label-md transition-colors duration-500 ${
                hasChannels
                  ? "border-waveform-rana bg-primary-tint text-primary"
                  : "border-divider text-metadata"
              }`}
              style={{ transitionDelay: `${hasChannels ? index * 180 : 0}ms` }}
            >
              {channel}
            </li>
          ))}
        </ul>
      </div>
    </>
  );
}

/** A value that fades in over a placeholder bar, without shifting the layout. */
function PendingValue({
  isOn,
  delay = 0,
  className = "",
  children,
}: {
  isOn: boolean;
  delay?: number;
  className?: string;
  children: ReactNode;
}) {
  const transitionDelay = `${isOn ? delay : 0}ms`;
  return (
    <dd className={`relative text-body-md ${className}`}>
      <span
        aria-hidden="true"
        className={`absolute top-1/2 left-0 h-2 w-2/5 -translate-y-1/2 rounded-full bg-surface-subtle transition-opacity duration-300 ${isOn ? "opacity-0" : ""}`}
        style={{ transitionDelay }}
      />
      <span
        className={`block transition-[opacity,translate] duration-500 ease-panel-switch ${isOn ? "" : "translate-y-1 opacity-0"}`}
        style={{ transitionDelay }}
      >
        {children}
      </span>
    </dd>
  );
}
