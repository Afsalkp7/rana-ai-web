import { CallScenario } from "@/components/call-preview/call-scenario";
import { ArrowLink, ButtonLink } from "@/components/ui/links";
import type { FeaturedIndustry } from "@/content/industries";
import { externalLinks } from "@/content/site";

export function IndustrySample({
  industry,
  number,
}: {
  industry: FeaturedIndustry;
  number: string;
}) {
  return (
    <div className="@container flex flex-col gap-lg lg:gap-xl">
      <div className="flex flex-wrap items-center justify-between gap-md font-mono text-mono-sm uppercase lg:border-b lg:border-divider lg:pb-md">
        <p className="text-metadata">
          Illustrative scenario · {industry.scenario}
        </p>
        <p className="hidden text-primary lg:block">
          {number} · {industry.shortName}
        </p>
      </div>

      <CallScenario call={industry.call} />

      <div className="flex flex-col gap-sm border-t border-divider pt-sm @min-[35rem]:flex-row @min-[35rem]:items-center @min-[35rem]:justify-between @min-[35rem]:pt-lg">
        <ArrowLink
          href={externalLinks.industry(industry.slug)}
          className="self-start py-xs @min-[35rem]:self-auto"
        >
          {industry.linkLabel}
        </ArrowLink>
        <ButtonLink href="#book-demo">Book a demo</ButtonLink>
      </div>
    </div>
  );
}
