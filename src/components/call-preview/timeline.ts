/** Time between one spoken word and the next, in ms. */
export const WORD_INTERVAL = 170;

export const splitWords = (text: string) => text.split(/\s+/).filter(Boolean);

/** Pause between one speaker and the next, in ms. */
const TURN_GAP = 450;

export type CallTimeline = {
  turns: { start: number; duration: number }[];
  connector: number;
  handoff: number;
};

/** When each part of a call appears, in ms. Longer lines take longer to say. */
export function getTimeline(turns: { text: string }[]): CallTimeline {
  let end = 200;
  const beats = turns.map(({ text }) => {
    const beat = {
      start: end,
      duration: splitWords(text).length * WORD_INTERVAL,
    };
    end = beat.start + beat.duration + TURN_GAP;
    return beat;
  });

  return { turns: beats, connector: end, handoff: end + 200 };
}
