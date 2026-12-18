import type { ReactNode } from "react";

export function Eyebrow({ children }: { children: ReactNode }) {
  return (
    <p className="font-mono text-mono-sm uppercase tracking-wider text-metadata">
      {children}
    </p>
  );
}

export function SectionHeading({
  eyebrow,
  children,
}: {
  eyebrow: string;
  children: ReactNode;
}) {
  return (
    <div className="flex flex-col gap-xs lg:gap-sm">
      <Eyebrow>{eyebrow}</Eyebrow>
      <h2 className="text-headline-lg-mobile text-headlines lg:text-headline-lg">
        {children}
      </h2>
    </div>
  );
}
