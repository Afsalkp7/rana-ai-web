"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useRef, useState } from "react";
import { Icon } from "@/components/ui/icon";
import { externalLinks, primaryNav } from "@/content/site";
import { HeaderCta } from "./header-cta";

/** Renders the toggle and, on its own row of the wrapping header, the drawer. */
export function MobileMenu() {
  const [isOpen, setIsOpen] = useState(false);
  const toggleRef = useRef<HTMLButtonElement>(null);
  const pathname = usePathname();

  function closeOnEscape(event: React.KeyboardEvent) {
    if (event.key === "Escape" && isOpen) {
      setIsOpen(false);
      toggleRef.current?.focus();
    }
  }

  return (
    <>
      <button
        ref={toggleRef}
        type="button"
        aria-expanded={isOpen}
        aria-controls="mobile-nav"
        aria-label="Navigation menu"
        onClick={() => setIsOpen((open) => !open)}
        onKeyDown={closeOnEscape}
        className="ml-sm inline-flex size-10 cursor-pointer items-center justify-center rounded-control border border-divider bg-surface md:hidden"
      >
        <Icon name={isOpen ? "close" : "menu"} />
      </button>

      <nav
        id="mobile-nav"
        aria-label="Mobile"
        hidden={!isOpen}
        onKeyDown={closeOnEscape}
        className="-mx-gutter-mobile basis-[calc(100%+40px)] border-t border-divider bg-surface px-gutter-mobile py-sm md:hidden"
      >
        {primaryNav.map(({ label, href }) => (
          <Link
            key={href}
            href={href}
            aria-current={pathname === href ? "page" : undefined}
            onClick={() => setIsOpen(false)}
            className="block py-sm text-label-lg text-body hover:text-headlines aria-[current=page]:text-primary"
          >
            {label}
          </Link>
        ))}
        <Link
          href={externalLinks.signIn}
          className="block py-sm text-label-lg text-body hover:text-headlines"
        >
          Sign in
        </Link>
        <HeaderCta className="my-sm w-full" />
      </nav>
    </>
  );
}
