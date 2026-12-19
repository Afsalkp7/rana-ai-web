import Link from "next/link";
import { externalLinks } from "@/content/site";

/** Compact "Book a demo" button for the header bar and the mobile menu. */
export function HeaderCta({ className = "" }: { className?: string }) {
  return (
    <Link
      href={externalLinks.bookDemo}
      className={`inline-flex min-h-10 items-center justify-center rounded-control bg-primary px-md text-label-md max-[359px]:px-sm whitespace-nowrap text-on-primary transition-colors hover:bg-primary-hover ${className}`}
    >
      Book a demo
    </Link>
  );
}
