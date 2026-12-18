import { Container } from "@/components/ui/container";
import { Icon } from "@/components/ui/icon";
import { DriftLink } from "@/components/ui/links";
import { SectionHeading } from "@/components/ui/section-heading";
import { faqs } from "@/content/home";
import { externalLinks } from "@/content/site";

export function Faq() {
  return (
    <section id="faq">
      <Container className="grid items-start gap-xl py-2xl lg:grid-cols-12 lg:gap-2xl lg:py-4xl">
        <div className="min-w-0 lg:col-span-4">
          <SectionHeading eyebrow="FAQ">Questions, answered</SectionHeading>
          <DriftLink href={externalLinks.faq} className="mt-md lg:mt-lg">
            All questions
          </DriftLink>
        </div>

        <div className="border-t border-divider min-w-0 lg:col-span-8">
          {faqs.map(({ question, answer }, index) => (
            <details
              key={question}
              open={index === 0}
              className="group border-b border-divider py-md lg:py-lg"
            >
              <summary className="flex cursor-pointer list-none items-center justify-between gap-md text-headline-sm transition-colors hover:text-primary">
                {question}
                <Icon
                  name="add"
                  className="text-metadata transition-transform duration-panel-switch group-open:rotate-45"
                />
              </summary>
              <p className="pt-sm text-body-sm text-body lg:pt-md lg:pr-xl lg:text-body-md">
                {answer}
              </p>
            </details>
          ))}
        </div>
      </Container>
    </section>
  );
}
