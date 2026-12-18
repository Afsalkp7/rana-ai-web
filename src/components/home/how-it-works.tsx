import { Container } from "@/components/ui/container";
import { SectionHeading } from "@/components/ui/section-heading";
import { CallStory } from "./call-story";

export function HowItWorks() {
  return (
    <section id="how-it-works">
      <Container>
        <div className="flex flex-col gap-xl border-b border-divider py-2xl lg:gap-2xl lg:pt-4xl lg:pb-3xl">
          <SectionHeading eyebrow="How it works">
            What happens on a call
          </SectionHeading>
          <CallStory />
        </div>
      </Container>
    </section>
  );
}
