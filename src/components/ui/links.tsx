import Link from "next/link";
import type { ComponentProps } from "react";
import { Icon, type IconName } from "./icon";

type LinkProps = ComponentProps<typeof Link>;

export function ButtonLink({ className = "", ...props }: LinkProps) {
  return (
    <Link
      className={`inline-flex items-center justify-center rounded-control bg-primary px-lg py-md text-center text-label-lg text-on-primary transition-colors hover:bg-primary-hover ${className}`}
      {...props}
    />
  );
}

export function ArrowLink({
  icon = "arrow-forward",
  className = "",
  children,
  ...props
}: LinkProps & { icon?: IconName }) {
  return (
    <Link
      className={`inline-flex items-center gap-sm rounded-control text-label-lg text-primary transition-colors hover:text-primary-hover ${className}`}
      {...props}
    >
      {children}
      <Icon name={icon} />
    </Link>
  );
}

/** Text link whose trailing arrow drifts gently. `before` enlarges its tap area. */
export function DriftLink({ className = "", children, ...props }: LinkProps) {
  return (
    <Link
      className={`relative inline-flex items-center gap-xs rounded-control before:absolute before:inset-x-0 before:-inset-y-sm text-label-lg text-primary transition-colors hover:text-primary-hover ${className}`}
      {...props}
    >
      {children}
      <DriftArrow />
    </Link>
  );
}

export function DriftArrow() {
  return (
    <span aria-hidden="true" className="loop-arrow">
      →
    </span>
  );
}
