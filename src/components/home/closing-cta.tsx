import Link from "next/link";
import type { ReactNode } from "react";
import { Container } from "@/components/ui/container";
import { contact, externalLinks } from "@/content/site";
import { StaticWaveform } from "./static-waveform";

const contactRows = [
  { label: "Call sales", link: contact.phone, note: contact.hours },
  {
    label: "WhatsApp",
    link: contact.whatsapp,
    note: "Quick replies in working hours",
  },
  { label: "Email", link: contact.email, note: "Reply within 1 working day" },
];

const focusRing =
  "focus-visible:outline-2 focus-visible:outline-offset-3 focus-visible:outline-white";

/** Opens the dark block that the footer completes. */
export function ClosingCta() {
  return (
    <section
      id="book-demo"
      aria-labelledby="closing-heading"
      className="relative overflow-hidden bg-[#0A0E13] text-white"
    >
      <StaticWaveform className="absolute inset-x-0 top-0 text-[#12B5A4] opacity-30" />

      <Container className="relative pt-[120px] pb-2xl lg:pt-[160px] lg:pb-3xl">
        <div className="flex max-w-[48rem] flex-col gap-lg">
          <h2
            id="closing-heading"
            className="text-[36px] leading-[42px] font-semibold tracking-[-0.8px] text-balance lg:text-[64px] lg:leading-[70px] lg:tracking-[-1.6px]"
          >
            Got a call you’re missing?
          </h2>
          <p className="max-w-[36rem] text-body-md text-[#A9B2BC] lg:text-body-lg">
            See how RANA answers enquiries in your language and hands off clear
            next steps to your team.
          </p>

          <div className="flex flex-col gap-md pt-sm sm:flex-row">
            <CtaLink
              href={externalLinks.bookDemo}
              className="border-[#12B5A4] bg-[#12B5A4] text-[#0A0E13] hover:border-[#3CCBBC] hover:bg-[#3CCBBC]"
            >
              Book a demo
            </CtaLink>
            <CtaLink
              href={externalLinks.startTrial}
              className="border-white text-white hover:border-[#3CCBBC] hover:text-[#3CCBBC]"
            >
              Start the ₹2,500 trial
            </CtaLink>
          </div>
          <p className="text-body-sm text-[#A9B2BC]">
            Demo = a walkthrough with our team. Trial = your real calls.
          </p>
        </div>

        <ul className="mt-2xl grid border-t border-[#1E252E] pt-md font-mono text-mono-sm md:grid-cols-3 md:gap-lg lg:mt-3xl">
          {contactRows.map(({ label, link, note }) => (
            <li key={label}>
              <a
                href={link.href}
                className={`flex min-h-11 flex-col justify-center gap-xs rounded-sm py-sm transition-colors hover:text-[#3CCBBC] ${focusRing}`}
              >
                <span>
                  <span className="text-[#A9B2BC]">{label}</span> {link.label}
                </span>
                <span className="text-[#A9B2BC]">{note}</span>
              </a>
            </li>
          ))}
        </ul>
      </Container>
    </section>
  );
}

function CtaLink({
  href,
  className,
  children,
}: {
  href: string;
  className: string;
  children: ReactNode;
}) {
  return (
    <Link
      href={href}
      className={`group inline-flex min-h-13 items-center justify-center gap-sm rounded-control border px-lg text-label-lg transition-colors ${focusRing} ${className}`}
    >
      {children}
      <span
        aria-hidden="true"
        className="transition-transform group-hover:translate-x-0.5"
      >
        →
      </span>
    </Link>
  );
}
