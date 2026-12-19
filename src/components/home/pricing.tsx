import type { ReactNode } from "react";
import Link from "next/link";
import { Container } from "@/components/ui/container";
import { Icon } from "@/components/ui/icon";
import { ButtonLink, DriftLink } from "@/components/ui/links";
import { SectionHeading } from "@/components/ui/section-heading";
import { startSteps } from "@/content/home";
import {
  billingExample,
  comparison,
  planIncludes,
  trialContents,
} from "@/content/pricing";
import { externalLinks } from "@/content/site";
import { RulerLine } from "./ruler-line";

export function Pricing() {
  return (
    <section id="pricing">
      <Container>
        <div className="flex flex-col gap-xl border-b border-divider py-2xl lg:gap-2xl lg:pt-4xl lg:pb-3xl">
          <div className="flex flex-wrap items-end justify-between gap-md">
            <SectionHeading eyebrow="Getting started & pricing">
              How do I start, and what does it cost?
            </SectionHeading>
            <p className="text-body-md text-metadata">
              RANA estimates 1–2 weeks to go live
            </p>
          </div>

          <ol className="grid gap-lg sm:grid-cols-2 lg:grid-cols-4">
            {startSteps.map(({ title, body }, index) => (
              <li
                key={title}
                className="flex flex-col gap-xs border-t border-divider pt-md"
              >
                <span className="font-mono text-mono-sm text-primary tabular-nums">
                  0{index + 1}
                </span>
                <h3 className="text-headline-sm">{title}</h3>
                <p className="text-body-sm text-pretty text-body">{body}</p>
              </li>
            ))}
          </ol>

          <div className="flex flex-col gap-lg">
            <div className="grid gap-lg lg:grid-cols-12">
              <PlanCard />
              <TrialCard />
            </div>
            <Comparison />
          </div>
        </div>
      </Container>
    </section>
  );
}

function PlanCard() {
  return (
    <article className="flex min-w-0 flex-col gap-xl rounded-md border border-divider bg-surface p-lg sm:p-xl lg:col-span-7">
      <CardLabel>Monthly plans</CardLabel>

      <Price prefix="From" amount="₹3" unit="per connected minute" />

      <BillingRuler />

      <div className="border-t border-divider pt-lg">
        <h4 className="text-body-md font-medium">Every plan includes</h4>
        <CheckList items={planIncludes} className="mt-md sm:grid-cols-2" />
      </div>

      <div className="mt-auto flex flex-wrap items-center gap-x-lg gap-y-md">
        <ButtonLink href={externalLinks.bookDemo} className="max-sm:w-full">
          Book a demo
        </ButtonLink>
        <DriftLink href={externalLinks.pricing}>See pricing</DriftLink>
        <p className="w-full text-body-sm text-metadata">
          Our team suggests the plan that fits your call volume.
        </p>
      </div>
    </article>
  );
}

function TrialCard() {
  return (
    <article className="flex min-w-0 flex-col gap-xl rounded-md border border-divider bg-surface p-lg sm:p-xl lg:col-span-5">
      <CardLabel>Trial pack</CardLabel>

      <Price amount="₹2,500" unit="one-time" />

      <div>
        <h4 className="text-headline-sm">Test it on your own calls</h4>
        <CheckList items={trialContents} className="mt-md" />
      </div>

      <dl className="divide-y divide-divider border-y border-divider text-body-sm">
        <Term label="Renewal">Not automatic</Term>
        <Term label="GST">Added where applicable</Term>
        <Term label="Later plan">Billed separately</Term>
      </dl>

      <div className="mt-auto flex flex-col items-start gap-md">
        <Link
          href={externalLinks.startTrial}
          className="inline-flex items-center justify-center rounded-control border border-divider bg-surface px-lg py-md text-label-lg text-primary transition-colors hover:border-primary hover:bg-primary-tint max-sm:w-full"
        >
          See trial details
        </Link>
        <p className="text-body-sm text-metadata">
          Trial = your real calls. Demo = a walkthrough with our team.
        </p>
      </div>
    </article>
  );
}

function CardLabel({ children }: { children: ReactNode }) {
  return (
    <h3 className="font-mono text-mono-sm uppercase text-metadata">
      {children}
    </h3>
  );
}

function Price({
  prefix,
  amount,
  unit,
}: {
  prefix?: string;
  amount: string;
  unit: string;
}) {
  return (
    <p className="flex flex-wrap items-baseline gap-x-md">
      {prefix && <span className="text-body-lg text-body">{prefix} </span>}
      <span className="text-[56px] leading-[62px] font-semibold tracking-[-1.6px] tabular-nums sm:text-[72px] sm:leading-[76px] sm:tracking-[-2px]">
        {amount}
      </span>{" "}
      <span className="text-body-lg text-body">{unit}</span>
    </p>
  );
}

function CheckList({
  items,
  className,
}: {
  items: string[];
  className: string;
}) {
  return (
    <ul className={`grid gap-x-lg gap-y-sm text-body-sm text-body ${className}`}>
      {items.map((item) => (
        <li key={item} className="flex items-start gap-sm">
          <Icon name="check" className="mt-0.5 size-4! text-primary" />
          {item}
        </li>
      ))}
    </ul>
  );
}

function Term({ label, children }: { label: string; children: ReactNode }) {
  return (
    <div className="flex justify-between gap-md py-sm">
      <dt className="text-metadata">{label}</dt>
      <dd className="text-right font-medium">{children}</dd>
    </div>
  );
}

/** One example call on a 30-second scale, showing how it is rounded up. */
function BillingRuler() {
  const { callSeconds, billedSeconds, scaleSeconds, pulseSeconds } =
    billingExample;
  const at = (seconds: number) => `${(seconds / scaleSeconds) * 100}%`;
  const ticks: number[] = [];
  for (let s = 0; s <= scaleSeconds; s += pulseSeconds) ticks.push(s);

  return (
    <div>
      <p className="flex flex-wrap items-baseline justify-between gap-x-md gap-y-xs">
        <span className="text-body-md">
          <span className="font-medium">{billingExample.call}</span>{" "}
          <span className="text-body">{billingExample.billed}</span>
        </span>
        <span className="font-mono text-mono-sm uppercase text-metadata">
          Example
        </span>
      </p>

      <div aria-hidden="true" className="mt-md">
        <div className="relative h-4 border-b border-divider">
          {ticks.map((seconds) => (
            <span
              key={seconds}
              className="absolute bottom-0 h-2 w-px -translate-x-1/2 bg-waveform-caller"
              style={{ left: at(seconds) }}
            />
          ))}
          <div
            className="absolute -bottom-0.5 left-0 h-1 bg-waveform-rana/30"
            style={{ width: at(billedSeconds) }}
          />
          <div
            className="absolute -bottom-0.5 left-0 h-1"
            style={{ width: at(callSeconds) }}
          >
            <RulerLine className="h-full bg-waveform-rana" />
          </div>
        </div>
        <div className="relative mt-sm h-4 font-mono text-mono-sm text-metadata tabular-nums">
          {ticks.map((seconds) => (
            <span
              key={seconds}
              className="absolute -translate-x-1/2 first:translate-x-0 last:-translate-x-full"
              style={{ left: at(seconds) }}
            >
              {Math.floor(seconds / 60)}:{String(seconds % 60).padStart(2, "0")}
            </span>
          ))}
        </div>
      </div>

      <p className="mt-md text-body-sm text-metadata">
        Billed in 30-second pulses. No answer, busy or switched off uses no
        minutes.
      </p>
    </div>
  );
}

function Comparison() {
  return (
    <div className="rounded-md border border-divider bg-surface px-md py-lg sm:p-xl">
      <table className="w-full table-fixed border-collapse text-left text-body-sm sm:text-body-md">
        <caption className="pb-lg text-left text-headline-sm">
          Compared with one telecaller
        </caption>
        <thead>
          <tr className="border-b border-divider align-bottom font-mono text-mono-sm uppercase text-metadata">
            <th scope="col" className="w-[32%] pb-sm font-medium sm:w-[26%]">
              <span className="sr-only">What is compared</span>
            </th>
            <th scope="col" className="pb-sm font-medium">
              Telecaller
            </th>
            <th scope="col" className="pb-sm font-medium text-primary">
              RANA AI
            </th>
          </tr>
        </thead>
        <tbody className="divide-y divide-divider">
          {comparison.map(({ label, telecaller, rana }) => (
            <tr key={label} className="align-top">
              <th scope="row" className="py-md pr-sm font-normal text-metadata">
                {label}
              </th>
              <td className="py-md pr-sm text-body sm:pr-md">{telecaller}</td>
              <td className="py-md font-medium">{rana}</td>
            </tr>
          ))}
        </tbody>
      </table>
      <p className="border-t border-divider pt-md text-body-sm text-metadata">
        Telecaller salaries are typical ranges in Indian metros. Source: RANA AI
        pricing page.
      </p>
    </div>
  );
}
