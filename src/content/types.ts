/** Copy that the mobile design shortens. `compact` shows below the lg breakpoint. */
export type ResponsiveCopy = string | { full: string; compact: string };

export type Speaker = { role: "rana" | "caller"; label: string };

export type Turn = {
  speaker: Speaker;
  time: string;
  text: string;
  /** Set for non-English turns, together with an English translation. */
  lang?: string;
  translation?: string;
};

/** Bar heights, in SVG units, for the first and second speaker. */
export type WaveformBars = { first: number[]; second: number[] };

export type HandoffRow = {
  label: string;
  value: string;
  isNextStep?: boolean;
};

export type CallScenario = {
  waveform: {
    label: string;
    wide: WaveformBars;
    compact: WaveformBars;
  };
  turns: [Turn, Turn];
  handoff: {
    title: string;
    rows: HandoffRow[];
  };
};
