"use client";

import { useState, type ReactNode } from "react";
import { ScenarioTabs } from "@/components/call-preview/scenario-tabs";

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

  return (
    <div className="flex flex-col gap-md">
      <ScenarioTabs
        label="Example calls by industry"
        items={calls}
        activeId={activeId}
        onSelect={setActiveId}
        className="max-md:auto-rows-[44px] md:grid-cols-6"
      />
      <div className="grid rounded-md border border-divider bg-surface">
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
              {panel}
            </div>
          );
        })}
      </div>
    </div>
  );
}
