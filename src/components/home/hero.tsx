import { Container } from "@/components/ui/container";
import { ArrowLink } from "@/components/ui/links";
import { Eyebrow } from "@/components/ui/section-heading";
import { CallPreview, CallPreviewProvider, PreviewCallButton } from "./call-preview";

export function Hero() {
  return (
    <CallPreviewProvider>
      <section>
        <Container className="grid items-start gap-xl pt-xl pb-2xl lg:grid-cols-12 lg:gap-2xl lg:pt-3xl lg:pb-4xl">
          <div className="flex min-w-0 flex-col gap-md lg:col-span-5 lg:gap-lg lg:pt-md">
            <Eyebrow>AI voice agents for Indian businesses</Eyebrow>
            <h1 className="text-display-lg-mobile text-balance lg:text-display-lg">
              Answer calls. Follow up with leads.
            </h1>
            <p className="max-w-prose text-body-md text-pretty text-body lg:text-body-lg">
              RANA handles incoming calls and follows up with enquiries in
              English and 10 Indian languages. Your team gets a summary and
              knows who to contact next.
            </p>
            <div className="flex flex-wrap items-center gap-md pt-sm lg:gap-lg">
              <PreviewCallButton>Preview a sample call</PreviewCallButton>
              <ArrowLink href="#book-demo" className="py-xs">
                Book a demo
              </ArrowLink>
            </div>
          </div>

          <div className="min-w-0 lg:col-span-7">
            <CallPreview />
          </div>
        </Container>
      </section>
    </CallPreviewProvider>
  );
}
