"use client";

import {
  createContext,
  useContext,
  useState,
  type ReactNode,
} from "react";
import { CallScenario } from "@/components/call-preview/call-scenario";
import { ScenarioTabs } from "@/components/call-preview/scenario-tabs";
import { usePlayInView } from "@/components/call-preview/use-play-in-view";
import { ButtonLink } from "@/components/ui/links";
import { getHeroScenarios } from "@/content/hero-calls";
import { useVisitorLanguage } from "./use-visitor-language";

const PREVIEW_ID = "sample-call";

const ReplayContext = createContext({ run: 0, replay: () => {} });

/** Lets the hero button replay the preview that sits beside it. */
export function CallPreviewProvider({ children }: { children: ReactNode }) {
  const [run, setRun] = useState(0);
  return (
    <ReplayContext value={{ run, replay: () => setRun((n) => n + 1) }}>
      {children}
    </ReplayContext>
  );
}

export function PreviewCallButton({ children }: { children: ReactNode }) {
  const { replay } = useContext(ReplayContext);
  return (
    <ButtonLink
      href={`#${PREVIEW_ID}`}
      onClick={replay}
      className="w-full sm:w-auto"
    >
      {children}
    </ButtonLink>
  );
}

export function CallPreview() {
  const language = useVisitorLanguage();
  const scenarios = getHeroScenarios(language ?? "en");
  const [activeId, setActiveId] = useState(scenarios[0].id);
  const { run } = useContext(ReplayContext);
  const { ref, "data-play": play } = usePlayInView<HTMLDivElement>();
  const active = scenarios.find(({ id }) => id === activeId) ?? scenarios[0];

  return (
    <div
      id={PREVIEW_ID}
      ref={ref}
      // Wait for the language, so the call never switches halfway through.
      data-play={language ? play : "waiting"}
      className="scroll-mt-md rounded-md border border-divider bg-surface p-md sm:p-xl"
    >
      <div className="@container flex flex-col gap-lg sm:gap-xl">
        <div className="flex flex-col gap-sm border-b border-divider pb-md @min-[35rem]:flex-row @min-[35rem]:items-center @min-[35rem]:justify-between @min-[35rem]:gap-md">
          <p className="font-mono text-mono-sm text-headlines">
            <span className="block uppercase text-metadata">
              Illustrative scenario
            </span>
            {active.tag}
          </p>

          <ScenarioTabs
            items={scenarios}
            activeId={active.id}
            onSelect={setActiveId}
            className="max-md:[&>button]:relative max-md:[&>button]:before:absolute max-md:[&>button]:before:inset-x-0 max-md:[&>button]:before:-inset-y-sm @min-[35rem]:inline-flex"
          />
        </div>

        {scenarios.map(({ id, call }) => (
          <div
            // A new key remounts the panel, which restarts its CSS animations.
            key={`${id}-${language}-${run}`}
            role="tabpanel"
            id={`${id}-panel`}
            aria-labelledby={`${id}-tab`}
            hidden={id !== active.id}
          >
            <CallScenario call={call} />
          </div>
        ))}
      </div>
    </div>
  );
}
