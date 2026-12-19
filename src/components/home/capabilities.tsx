import { Container } from "@/components/ui/container";
import { SectionHeading } from "@/components/ui/section-heading";
import { alertDetails, capabilities, integrationGroups } from "@/content/home";
import { SampleDashboard } from "./sample-dashboard";

export function Capabilities() {
  return (
    <section id="capabilities">
      <Container>
        <div className="flex flex-col gap-lg border-b border-divider py-2xl lg:py-3xl">
          <SectionHeading eyebrow="Capabilities">
            What your team gets
          </SectionHeading>

          <SampleDashboard />

          <div className="grid gap-lg lg:grid-cols-12">
            <article className="flex min-w-0 flex-col gap-md rounded-md border border-divider bg-surface p-md sm:p-lg lg:col-span-5">
              <header className="flex flex-wrap items-center justify-between gap-sm border-b border-divider pb-sm font-mono text-mono-sm text-metadata">
                <span className="uppercase">Example alert</span>
                <span>WhatsApp · now</span>
              </header>
              <div className="rounded-md bg-primary-tint p-md">
                <h3 className="text-headline-sm text-pretty">
                  Hot lead: Kiran wants a site visit on Sunday at 4 PM.
                </h3>
                <p className="mt-xs text-body-sm text-body">
                  Summary, score and recording attached.
                </p>
              </div>
              <dl className="grid grid-cols-2 gap-x-lg gap-y-sm">
                {alertDetails.map(({ label, value, isNextStep }) => (
                  <div key={label}>
                    <dt className="font-mono text-mono-sm text-metadata">
                      {label}
                    </dt>
                    <dd
                      className={`text-body-sm font-medium ${isNextStep ? "text-outcome-accent" : ""}`}
                    >
                      {value}
                    </dd>
                  </div>
                ))}
              </dl>
            </article>

            <ul className="grid gap-x-lg border-b border-divider sm:grid-cols-2 lg:col-span-7">
              {capabilities.map(({ title, benefit }) => (
                <li
                  key={title}
                  className="flex flex-col justify-center gap-xs border-t border-divider py-sm"
                >
                  <h3 className="text-label-lg">{title}</h3>
                  <p className="text-body-sm text-metadata">{benefit}</p>
                </li>
              ))}
            </ul>
          </div>

          <dl className="flex flex-col gap-sm lg:flex-row lg:gap-2xl">
            {integrationGroups.map(({ label, names }) => (
              <div
                key={label}
                className="flex flex-col gap-xs sm:flex-row sm:items-baseline sm:gap-md"
              >
                <dt className="shrink-0 font-mono text-mono-sm text-metadata">
                  {label}
                </dt>
                <dd className="text-body-sm text-body">{names.join(" · ")}</dd>
              </div>
            ))}
          </dl>
        </div>
      </Container>
    </section>
  );
}
