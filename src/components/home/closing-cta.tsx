import Link from "next/link";
import { Container } from "@/components/ui/container";
import { DriftArrow } from "@/components/ui/links";
import { SignalBars } from "@/components/ui/signal-bars";
import { contact, externalLinks } from "@/content/site";

const contactOptions = [
  { label: "Call sales", link: contact.phone, note: contact.hours },
  {
    label: "WhatsApp",
    link: contact.whatsapp,
    note: "Quick replies in working hours",
  },
  {
    label: "Email",
    link: contact.email,
    note: "Reply within 1 working day",
  },
];

/** The only dark section on the page. */
export function ClosingCta() {
  return (
    <section id="book-demo" className="bg-headlines text-on-primary">
      <Container className="py-3xl lg:py-4xl">
        <div className="flex flex-col gap-xl md:flex-row md:items-center md:justify-between md:gap-2xl">
          <div className="flex max-w-[36rem] flex-col items-start gap-md">
            <SignalBars heights={[12, 20, 24, 16, 8]} />
            <h2 className="text-display-lg-mobile text-balance lg:text-display-lg">
              Got a call you’re missing?
            </h2>
            <p className="text-body-md text-divider lg:text-body-lg">
              See how RANA answers enquiries in your language and hands off clear
              next steps to your team.
            </p>
          </div>

          <div className="flex shrink-0 flex-col items-start gap-md md:items-end">
            <Link
              href={externalLinks.bookDemo}
              className="inline-flex items-center justify-center rounded-control bg-waveform-rana px-xl py-md text-label-lg text-headlines transition-colors hover:bg-surface focus-visible:outline-waveform-rana"
            >
              Book a demo
            </Link>
            <Link
              href={externalLinks.startTrial}
              className="inline-flex items-center gap-xs text-label-md transition-colors hover:text-waveform-rana focus-visible:outline-waveform-rana"
            >
              Or start the ₹2,500 trial <DriftArrow />
            </Link>
          </div>
        </div>

        <dl className="mt-2xl grid gap-lg border-t border-white/15 pt-xl sm:grid-cols-3">
          {contactOptions.map(({ label, link, note }) => (
            <div key={label}>
              <dt className="font-mono text-mono-sm text-divider">{label}</dt>
              <dd className="mt-xs">
                <a
                  href={link.href}
                  className="text-headline-sm transition-colors hover:text-waveform-rana focus-visible:outline-waveform-rana"
                >
                  {link.label}
                </a>
                <p className="mt-xs text-body-sm text-divider">{note}</p>
              </dd>
            </div>
          ))}
        </dl>
      </Container>
    </section>
  );
}
