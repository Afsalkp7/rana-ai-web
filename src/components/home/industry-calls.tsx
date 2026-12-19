import { Container } from "@/components/ui/container";
import { DriftLink } from "@/components/ui/links";
import { SectionHeading } from "@/components/ui/section-heading";
import { industryCalls, languages } from "@/content/industry-calls";
import { IndustryCallPanel } from "./industry-call-panel";
import { IndustryCallSwitcher } from "./industry-call-switcher";

export function IndustryCalls() {
  return (
    <section id="industries">
      <Container>
        <div className="flex flex-col gap-xl border-b border-divider py-2xl lg:pt-4xl lg:pb-3xl">
          <SectionHeading eyebrow="Industries">
            See a sample call for your industry
          </SectionHeading>

          <IndustryCallSwitcher
            calls={industryCalls.map((call) => ({
              id: call.id,
              tab: call.tab,
              panel: <IndustryCallPanel call={call} />,
            }))}
          />

          <div className="flex flex-col gap-lg lg:flex-row lg:items-center lg:justify-between">
            <ul
              aria-label="Languages RANA speaks"
              className="flex flex-wrap gap-x-md gap-y-xs text-body-md text-body"
            >
              {languages.map(({ lang, name }) => (
                <li
                  key={lang}
                  lang={lang}
                  className={lang === "ml" ? "font-malayalam" : undefined}
                >
                  {name}
                </li>
              ))}
            </ul>
            <DriftLink href="/for" className="shrink-0 self-start lg:self-auto">
              See all industries
            </DriftLink>
          </div>
        </div>
      </Container>
    </section>
  );
}
