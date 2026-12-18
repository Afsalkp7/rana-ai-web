"use client";

import { Fragment, useState, type ReactNode } from "react";
import { ScenarioTabs } from "@/components/call-preview/scenario-tabs";
import { usePlayInView } from "@/components/call-preview/use-play-in-view";

/**
 * Crossfades between example calls. All panels share one grid cell, so the
 * card is always as tall as the tallest call and never shifts the page.
 */
export function IndustryCallSwitcher({
  calls,
}: {
  calls: { id: string; tab: string; panel: ReactNode }[];
}) {
  const [activeId, setActiveId] = useState(calls[0].id);
  const [runs, setRuns] = useState<Record<string, number>>({});
  const { ref, "data-play": play } = usePlayInView<HTMLDivElement>();

  function select(id: string) {
    if (id === activeId) return;
    setActiveId(id);
    setRuns({ ...runs, [id]: (runs[id] ?? 0) + 1 });
  }

  return (
    <div className="flex flex-col gap-md">
      <ScenarioTabs
        label="Example calls by industry"
        items={calls}
        activeId={activeId}
        onSelect={select}
        className="md:grid-cols-6"
      />
      <div
        ref={ref}
        data-play={play}
        className="grid rounded-md border border-divider bg-surface"
      >
        {calls.map(({ id, panel }) => {
          const isActive = id === activeId;
          return (
            <div
              key={id}
              role="tabpanel"
              id={`${id}-panel`}
              aria-labelledby={`${id}-tab`}
              aria-hidden={!isActive}
              inert={!isActive}
              className={`col-start-1 row-start-1 min-w-0 p-md transition-opacity duration-300 sm:p-xl ${
                isActive ? "" : "opacity-0"
              }`}
            >
              {/* A new key remounts the call, so it starts from the top. */}
              <Fragment key={runs[id] ?? 0}>{panel}</Fragment>
            </div>
          );
        })}
      </div>
    </div>
  );
}
