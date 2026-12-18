import type { ReactNode } from "react";

/** Centres content at the 1280px maximum width with the page gutters. */
export function Container({
  className = "",
  children,
}: {
  className?: string;
  children: ReactNode;
}) {
  return (
    <div
      className={`mx-auto w-full max-w-container-max px-gutter-mobile md:px-xl ${className}`}
    >
      {children}
    </div>
  );
}
