import Link from "next/link";
import { Container } from "@/components/ui/container";
import { externalLinks, primaryNav } from "@/content/site";
import { MobileMenu } from "./mobile-menu";
import { NavLink } from "./nav-link";

export function SiteHeader() {
  return (
    <header className="border-b border-divider bg-canvas">
      <Container className="flex flex-wrap items-center">
        <div className="mr-auto flex h-16 items-center md:h-20">
          <Link href="/" className="text-headline-sm text-headlines">
            RANA AI
          </Link>
        </div>

        <nav aria-label="Primary" className="hidden items-center gap-2xl md:flex">
          {primaryNav.map((item) => (
            <NavLink key={item.href} {...item} />
          ))}
        </nav>

        <a
          href={externalLinks.signIn}
          className="text-label-md text-metadata transition-colors hover:text-headlines md:ml-2xl md:border-l md:border-divider md:pl-lg"
        >
          Sign in
        </a>

        <MobileMenu />
      </Container>
    </header>
  );
}
