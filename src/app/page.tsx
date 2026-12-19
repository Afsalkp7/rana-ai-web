import type { Metadata } from "next";
import { Capabilities } from "@/components/home/capabilities";
import { ClosingCta } from "@/components/home/closing-cta";
import { CustomerProof } from "@/components/home/customer-proof";
import { Faq } from "@/components/home/faq";
import { Hero } from "@/components/home/hero";
import { HowItWorks } from "@/components/home/how-it-works";
import { IndustryCalls } from "@/components/home/industry-calls";
import { Pricing } from "@/components/home/pricing";

const title = "AI voice agent for Indian businesses | RANA AI";
const description =
  "RANA AI answers incoming calls and follows up with leads in English and 10 Indian languages, then sends your team a summary with the next step.";

export const metadata: Metadata = {
  title: { absolute: title },
  description,
  openGraph: {
    type: "website",
    siteName: "RANA AI",
    locale: "en_IN",
    title,
    description,
  },
};

export default function HomePage() {
  return (
    <>
      <Hero />
      <CustomerProof />
      <HowItWorks />
      <IndustryCalls />
      <Capabilities />
      <Pricing />
      <Faq />
      <ClosingCta />
    </>
  );
}
