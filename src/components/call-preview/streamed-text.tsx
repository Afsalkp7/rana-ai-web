import { splitWords } from "./timeline";

/**
 * Text that appears word by word over `duration`. The words are always in the
 * page, so the layout doesn't move and screen readers get the whole sentence.
 */
export function StreamedText({
  text,
  start,
  duration,
}: {
  text: string;
  start: number;
  duration: number;
}) {
  const words = splitWords(text);

  return words.map((word, index) => (
    <span
      key={index}
      className="call-word"
      style={{
        animationDelay: `${Math.round(start + (duration * index) / words.length)}ms`,
      }}
    >
      {index > 0 && " "}
      {word}
    </span>
  ));
}
