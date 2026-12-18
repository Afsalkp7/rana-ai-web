"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

export function NavLink({ href, label }: { href: string; label: string }) {
  const isCurrent = usePathname() === href;

  return (
    <Link
      href={href}
      aria-current={isCurrent ? "page" : undefined}
      className={`border-b-2 py-xs text-label-md transition-colors ${
        isCurrent
          ? "border-primary text-primary"
          : "border-transparent text-body hover:text-headlines"
      }`}
    >
      {label}
    </Link>
  );
}
