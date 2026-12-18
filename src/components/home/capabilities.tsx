import { HandoffRows } from "@/components/call-preview/handoff-rows";
import { Container } from "@/components/ui/container";
import { SectionHeading } from "@/components/ui/section-heading";
import { alertDetails, capabilities, integrationGroups } from "@/content/home";

export function Capabilities() {
  return (
    <section id="capabilities">
      <Container>
        <div className="flex flex-col gap-xl border-b border-divider py-2xl lg:gap-2xl lg:pt-4xl lg:pb-3xl">
          <SectionHeading eyebrow="Capabilities">
            What your team gets
          </SectionHeading>

          <div className="grid items-start gap-xl lg:grid-cols-12 lg:gap-2xl">
            <article className="flex min-w-0 flex-col gap-lg rounded-md border border-divider bg-surface p-lg md:p-xl lg:col-span-6">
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
              <HandoffRows rows={alertDetails} />
            </article>

            <ul className="border-t border-divider lg:col-span-6">
              {capabilities.map(({ title, benefit }) => (
                <li
                  key={title}
                  className="flex flex-col gap-xs border-b border-divider py-md"
                >
                  <h3 className="text-label-lg">{title}</h3>
                  <p className="text-body-sm text-metadata">{benefit}</p>
                </li>
              ))}
            </ul>
          </div>

          <dl className="flex flex-col gap-md lg:flex-row lg:gap-2xl">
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
