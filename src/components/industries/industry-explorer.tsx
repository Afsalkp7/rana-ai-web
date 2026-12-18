"use client";

import { useState, type ReactNode } from "react";
import { usePlayInView } from "@/components/call-preview/use-play-in-view";
import { IndustryRowText } from "./industry-row-text";

type Item = {
  id: string;
  number: string;
  name: string;
  outcome: string;
  panel: ReactNode;
};

/**
 * Index of industries with one open sample call. On small screens each sample
 * opens under its row; from lg the open sample fills the right-hand columns.
 * `children` are the remaining index rows.
 */
export function IndustryExplorer({
  items,
  children,
}: {
  items: Item[];
  children: ReactNode;
}) {
  const [activeId, setActiveId] = useState(items[0].id);
  const { ref, "data-play": play } = usePlayInView<HTMLDivElement>();

  return (
    <div
      ref={ref}
      data-play={play}
      // The trailing 1fr row absorbs a tall sample so index rows keep their height.
      className="grid grid-cols-1 lg:grid-cols-[5fr_7fr] lg:grid-rows-[repeat(10,auto)_1fr] lg:gap-x-2xl"
    >
      <div className="hidden items-center justify-between border-b border-divider pb-sm font-mono text-mono-sm text-metadata lg:flex">
        <span className="uppercase">Industry index</span>
        <span>01–02 interactive · 03–09 pages</span>
      </div>

      {items.map(({ id, number, name, outcome, panel }) => {
        const isActive = id === activeId;
        return (
          <div key={id} className="contents">
            <button
              type="button"
              aria-expanded={isActive}
              aria-controls={`${id}-sample`}
              onClick={() => setActiveId(id)}
              className={`flex w-full cursor-pointer items-start justify-between gap-sm border-b border-l-2 border-b-divider px-sm py-md text-left transition-colors lg:col-start-1 lg:gap-md lg:px-md ${
                isActive
                  ? "border-l-primary bg-surface"
                  : "border-l-transparent hover:bg-surface"
              }`}
            >
              <IndustryRowText
                number={number}
                name={name}
                outcome={outcome}
                tone={isActive ? "active" : "interactive"}
              />
              <span
                className={`shrink-0 pt-xs font-mono text-mono-sm uppercase ${isActive ? "text-primary" : "text-metadata"}`}
              >
                {isActive ? "Showing" : "Preview"}
              </span>
            </button>

            <div
              id={`${id}-sample`}
              hidden={!isActive}
              className="min-w-0 border-b border-divider bg-surface p-md lg:col-start-2 lg:row-span-full lg:self-start lg:rounded-md lg:border lg:p-xl"
            >
              {panel}
            </div>
          </div>
        );
      })}

      {children}
    </div>
  );
}
