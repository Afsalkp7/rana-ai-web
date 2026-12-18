import Link from "next/link";
import { Container } from "@/components/ui/container";
import { address, footerColumns, socialLinks } from "@/content/footer";
import { contact } from "@/content/site";

const linkStyle =
  "rounded-sm text-body-sm text-[#A9B2BC] transition-colors hover:text-white focus-visible:outline-2 focus-visible:outline-offset-3 focus-visible:outline-white";

export function SiteFooter() {
  return (
    <footer className="border-t border-[#1E252E] bg-[#06080D] text-white">
      <Container className="py-2xl lg:py-3xl">
        <div className="flex flex-col gap-lg md:flex-row md:justify-between">
          <div>
            <p className="text-headline-md">RANA AI</p>
            <p className="mt-xs text-body-sm text-[#A9B2BC]">
              Voice agents for Indian businesses
            </p>
          </div>
          <address className="flex flex-col items-start gap-xs text-body-sm text-[#A9B2BC] not-italic md:items-end md:text-right">
            <span>
              {address[0]}
              <br />
              {address[1]}
            </span>
            <a href={contact.phone.href} className={linkStyle}>
              {contact.phone.label}
            </a>
            <a href={contact.email.href} className={linkStyle}>
              {contact.email.label}
            </a>
          </address>
        </div>

        <nav
          aria-label="Footer"
          className="mt-2xl grid gap-x-lg gap-y-xl min-[360px]:grid-cols-2 md:grid-cols-3 lg:grid-cols-6"
        >
          {footerColumns.map(({ title, links }) => (
            <div key={title} className="min-w-0">
              <h2 className="font-mono text-mono-sm uppercase">{title}</h2>
              <ul className="mt-md flex flex-col gap-sm">
                {links.map(({ label, href }) => (
                  <li key={href}>
                    <Link href={href} className={linkStyle}>
                      {label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </nav>

        <div className="mt-2xl flex flex-col gap-md border-t border-[#1E252E] pt-lg md:flex-row md:items-center md:justify-between">
          <p className="text-body-sm text-[#A9B2BC]">
            © 2026 RANA AI · Built in Hyderabad
          </p>
          <ul className="flex flex-wrap gap-x-lg gap-y-sm">
            {socialLinks.map(({ label, href }) => (
              <li key={label}>
                <a
                  href={href}
                  aria-label={`RANA AI on ${label}`}
                  className={linkStyle}
                >
                  {label}
                </a>
              </li>
            ))}
          </ul>
        </div>
      </Container>
    </footer>
  );
}
