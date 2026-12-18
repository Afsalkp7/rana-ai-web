import { Capabilities } from "@/components/home/capabilities";
import { ClosingCta } from "@/components/home/closing-cta";
import { CustomerProof } from "@/components/home/customer-proof";
import { Faq } from "@/components/home/faq";
import { Hero } from "@/components/home/hero";
import { HowItWorks } from "@/components/home/how-it-works";
import { IndustryCalls } from "@/components/home/industry-calls";
import { Pricing } from "@/components/home/pricing";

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
