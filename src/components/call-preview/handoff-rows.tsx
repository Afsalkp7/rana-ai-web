import type { HandoffRow } from "@/content/types";

export function HandoffRows({ rows }: { rows: HandoffRow[] }) {
  return (
    <dl className="flex flex-col gap-sm">
      {rows.map(({ label, value, isNextStep }) => (
        <div key={label}>
          <dt className="font-mono text-mono-sm text-metadata">{label}</dt>
          <dd
            className={`text-body-sm ${isNextStep ? "text-outcome-accent" : "text-headlines"}`}
          >
            {value}
          </dd>
        </div>
      ))}
    </dl>
  );
}
