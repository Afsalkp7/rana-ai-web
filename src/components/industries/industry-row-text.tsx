const tones = {
  active: { number: "text-primary", name: "", outcome: "text-body" },
  interactive: { number: "text-metadata", name: "", outcome: "text-body" },
  link: {
    number: "text-metadata",
    name: "transition-colors group-hover:text-primary",
    outcome: "text-metadata",
  },
};

export function IndustryRowText({
  number,
  name,
  outcome,
  tone,
}: {
  number: string;
  name: string;
  outcome: string;
  tone: keyof typeof tones;
}) {
  const styles = tones[tone];
  return (
    <span className="flex min-w-0 items-start gap-sm lg:gap-md">
      <span
        className={`shrink-0 pt-xs font-mono text-mono-sm tabular-nums ${styles.number}`}
      >
        {number}
      </span>
      <span className="flex min-w-0 flex-col gap-xs">
        <span className={`text-headline-sm ${styles.name}`}>{name}</span>
        <span className={`text-body-sm ${styles.outcome}`}>{outcome}</span>
      </span>
    </span>
  );
}
