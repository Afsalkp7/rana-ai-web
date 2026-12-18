"use client";

import { useRef, type KeyboardEvent } from "react";
import { Copy } from "@/components/ui/copy";
import type { ResponsiveCopy } from "@/content/types";

/** Tab list for sample calls. Each panel needs `${id}-panel` as its id. */
export function ScenarioTabs({
  label = "Sample call scenarios",
  items,
  activeId,
  onSelect,
  className = "",
}: {
  label?: string;
  items: { id: string; tab: ResponsiveCopy }[];
  activeId: string;
  onSelect: (id: string) => void;
  className?: string;
}) {
  const tabs = useRef<(HTMLButtonElement | null)[]>([]);

  function moveBetweenTabs(event: KeyboardEvent, index: number) {
    const last = items.length - 1;
    const target = {
      ArrowRight: index === last ? 0 : index + 1,
      ArrowLeft: index === 0 ? last : index - 1,
      Home: 0,
      End: last,
    }[event.key];
    if (target === undefined) return;

    event.preventDefault();
    onSelect(items[target].id);
    tabs.current[target]?.focus();
  }

  return (
    <div
      role="tablist"
      aria-label={label}
      className={`grid shrink-0 grid-cols-2 gap-xs rounded-control border border-divider bg-canvas p-xs ${className}`}
    >
      {items.map(({ id, tab }, index) => {
        const isActive = id === activeId;
        return (
          <button
            key={id}
            ref={(element) => {
              tabs.current[index] = element;
            }}
            type="button"
            role="tab"
            id={`${id}-tab`}
            aria-selected={isActive}
            aria-controls={`${id}-panel`}
            tabIndex={isActive ? 0 : -1}
            onClick={() => onSelect(id)}
            onKeyDown={(event) => moveBetweenTabs(event, index)}
            className={`cursor-pointer rounded-sm border px-sm py-xs text-label-md transition-colors ${
              isActive
                ? "border-divider bg-surface text-headlines"
                : "border-transparent text-metadata hover:text-headlines"
            }`}
          >
            <Copy text={tab} />
          </button>
        );
      })}
    </div>
  );
}
