import type { ResponsiveCopy } from "@/content/types";

/** Renders copy, swapping in the mobile design's shorter wording below lg. */
export function Copy({ text }: { text: ResponsiveCopy }) {
  if (typeof text === "string") return text;

  return (
    <>
      <span className="lg:hidden">{text.compact}</span>
      <span className="hidden lg:inline">{text.full}</span>
    </>
  );
}
