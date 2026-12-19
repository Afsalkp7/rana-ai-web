import type { ReactNode } from "react";
import { RevealOnce } from "@/components/ui/reveal-once";
import { sampleCall } from "@/content/sample-dashboard";

/** One call from the hero's clinic example, as the team would pick it up. */
export function SampleDashboard() {
  const { call, summary, followUp, owner } = sampleCall;

  return (
    <RevealOnce>
      <article className="rounded-md border border-divider bg-surface">
        <header className="flex flex-wrap items-center justify-between gap-x-md gap-y-xs border-b border-divider px-md py-sm sm:px-lg">
          <h3 className="text-headline-sm">Calls to follow up</h3>
          <p className="font-mono text-mono-sm uppercase text-metadata">
            Sample dashboard · illustrative data
          </p>
        </header>

        <dl className="grid gap-sm px-md py-md sm:grid-cols-2 sm:gap-md sm:px-lg lg:grid-cols-[1fr_2fr_1.5fr_1fr]">
          <Cell label="Call" value={call.direction} detail={call.source} />
          <Cell label="Summary" value={summary.need} detail={summary.text} />
          <Cell
            label="Follow-up"
            value={
              <span className="inline-flex items-center gap-sm text-outcome-accent">
                <span
                  aria-hidden="true"
                  className="size-2 rounded-full bg-outcome-accent"
                />
                {followUp.status}
              </span>
            }
            detail={followUp.action}
          />
          <Cell label="Owner" value={owner.name} detail={owner.team} />
        </dl>
      </article>
    </RevealOnce>
  );
}

function Cell({
  label,
  value,
  detail,
}: {
  label: string;
  value: ReactNode;
  detail: string;
}) {
  return (
    <div className="min-w-0">
      <dt className="font-mono text-mono-sm text-metadata">{label}</dt>
      <dd className="mt-xs">
        <p className="text-body-md font-medium">{value}</p>
        <p className="text-body-sm text-pretty text-body">{detail}</p>
      </dd>
    </div>
  );
}
