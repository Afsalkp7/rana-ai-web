import Link from "next/link";
import { Container } from "@/components/ui/container";
import { contact, footerGroups } from "@/content/site";

const linkStyle =
  "text-body-sm text-body transition-colors hover:text-headlines";

export function SiteFooter() {
  return (
    <footer className="border-t border-divider bg-canvas">
      <Container className="py-2xl">
        <div className="grid gap-xl lg:grid-cols-[1.5fr_3fr] lg:gap-2xl">
          <div className="flex flex-col items-start gap-xs">
            <p className="text-headline-sm">RANA AI</p>
            <p className="text-body-sm text-metadata">
              Voice agents for Indian businesses
            </p>
            <a href={contact.phone.href} className={`mt-sm ${linkStyle}`}>
              {contact.phone.label}
            </a>
            <a href={contact.email.href} className={linkStyle}>
              {contact.email.label}
            </a>
          </div>

          <nav
            aria-label="Footer"
            className="grid grid-cols-2 gap-lg md:grid-cols-4"
          >
            {footerGroups.map(({ title, links }) => (
              <div key={title}>
                <h2 className="font-mono text-mono-sm uppercase text-metadata">
                  {title}
                </h2>
                <ul className="mt-sm flex flex-col gap-sm">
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
        </div>
        <p className="mt-xl border-t border-divider pt-lg text-body-sm text-metadata">
          © 2026 RANA AI · Hyderabad, India
        </p>
      </Container>
    </footer>
  );
}
