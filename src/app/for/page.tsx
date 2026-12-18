import type { Metadata } from "next";
import { IndustryExplorer } from "@/components/industries/industry-explorer";
import { IndustryRowText } from "@/components/industries/industry-row-text";
import { IndustrySample } from "@/components/industries/industry-sample";
import { Container } from "@/components/ui/container";
import { DemoCta } from "@/components/ui/demo-cta";
import { Icon } from "@/components/ui/icon";
import { Eyebrow } from "@/components/ui/section-heading";
import { featuredIndustries, linkedIndustries } from "@/content/industries";
import { externalLinks } from "@/content/site";

export const metadata: Metadata = {
  title: "Industries",
  description:
    "Explore the calls your team can hand off to RANA, from patient enquiries to admissions follow-ups.",
};

const indexNumber = (position: number) => String(position).padStart(2, "0");

export default function IndustriesPage() {
  return (
    <>
      <section>
        <Container>
          <div className="border-b border-divider pt-xl pb-lg lg:pt-3xl lg:pb-2xl">
            <div className="flex max-w-[48rem] flex-col gap-md">
              <Eyebrow>Industries</Eyebrow>
              <h1 className="text-display-lg-mobile text-balance lg:text-display-lg">
                See what RANA can do for your industry.
              </h1>
              <p className="max-w-prose text-body-md text-pretty text-body lg:text-body-lg">
                Explore the calls your team can hand off, from patient enquiries
                to admissions follow-ups.
              </p>
            </div>
          </div>
        </Container>
      </section>

      <section aria-label="Industry index">
        <Container className="py-xl lg:py-3xl">
          <IndustryExplorer
            items={featuredIndustries.map((industry, index) => ({
              id: industry.id,
              number: indexNumber(index + 1),
              name: industry.name,
              outcome: industry.outcome,
              panel: (
                <IndustrySample
                  industry={industry}
                  number={indexNumber(index + 1)}
                />
              ),
            }))}
          >
            {linkedIndustries.map(({ name, outcome, slug }, index) => (
              <a
                key={slug}
                href={externalLinks.industry(slug)}
                className="group flex items-start justify-between gap-sm border-b border-divider px-sm py-md transition-colors hover:bg-surface-subtle lg:col-start-1 lg:gap-md lg:px-md"
              >
                <IndustryRowText
                  number={indexNumber(featuredIndustries.length + index + 1)}
                  name={name}
                  outcome={outcome}
                  tone="link"
                />
                <Icon
                  name="arrow-outward"
                  className="mt-xs text-metadata group-hover:text-primary"
                />
              </a>
            ))}
          </IndustryExplorer>
        </Container>
      </section>

      <section id="book-demo" className="border-t border-divider bg-surface">
        <Container className="py-2xl lg:py-3xl">
          <DemoCta
            title="Don’t see your industry?"
            body="Tell us about your call volume and language needs, and we’ll walk through a tailored sample call."
          />
        </Container>
      </section>
    </>
  );
}
