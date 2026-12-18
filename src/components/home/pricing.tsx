import Link from "next/link";
import { Container } from "@/components/ui/container";
import { DriftLink } from "@/components/ui/links";
import { Icon } from "@/components/ui/icon";
import { SectionHeading } from "@/components/ui/section-heading";
import { SignalBars } from "@/components/ui/signal-bars";
import { startSteps, trialContents } from "@/content/home";
import { externalLinks } from "@/content/site";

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

          <div>
            <div className="grid divide-y divide-divider rounded-md border border-divider bg-surface md:grid-cols-2 md:divide-x md:divide-y-0">
              <div className="flex flex-col items-start justify-between gap-lg p-lg lg:p-2xl">
                <div className="flex flex-col gap-sm">
                  <div className="flex items-center gap-md">
                    <p className="text-display-lg-mobile tabular-nums lg:text-display-lg">
                      From ₹3
                    </p>
                    <SignalBars heights={[8, 16]} />
                  </div>
                  <p className="text-headline-sm">per connected minute</p>
                  <p className="text-body-sm text-metadata">
                    Billed in 30-second pulses
                  </p>
                </div>
                <DriftLink href={externalLinks.pricing}>See pricing</DriftLink>
              </div>

              <div className="flex flex-col items-start justify-between gap-lg p-lg lg:p-2xl">
                <div className="flex flex-col gap-sm">
                  <h3 className="text-headline-md">Test it on your own calls</h3>
                  <p className="text-body-md tabular-nums text-body">
                    ₹2,500 one-time trial pack · no auto-renewal
                  </p>
                  <ul className="mt-xs flex flex-col gap-xs text-body-sm text-body">
                    {trialContents.map((item) => (
                      <li key={item} className="flex items-center gap-sm">
                        <Icon name="check" className="size-4! text-primary" />
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
                <Link
                  href={externalLinks.startTrial}
                  className="inline-flex items-center justify-center rounded-control border border-divider bg-surface px-lg py-md text-label-lg text-primary transition-colors hover:border-primary hover:bg-primary-tint"
                >
                  Start a trial
                </Link>
              </div>
            </div>

            <p className="mt-md text-body-sm text-metadata">
              Trial = your real calls. Demo = a walkthrough with our team.
            </p>
          </div>
        </div>
      </Container>
    </section>
  );
}
