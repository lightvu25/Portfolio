import Link from "next/link";
import type { ReactNode } from "react";

interface ButtonLinkProps {
  href: string;
  variant?: "primary" | "secondary" | "ghost";
  icon?: "arrow-right" | "spark";
  children: ReactNode;
  className?: string;
}

export function ButtonLink({
  href,
  variant = "primary",
  icon,
  children,
  className = "",
}: ButtonLinkProps) {
  const base =
    "inline-flex min-h-11 items-center justify-center gap-2 rounded-full px-5 py-2.5 text-sm font-semibold tracking-tight";

  const styles =
    variant === "primary"
      ? "lg-btn lg-btn-dark"
      : variant === "secondary"
        ? "lg-btn lg-btn-light lg-refract"
        : "text-ink-muted hover:text-accent underline underline-offset-4";

  return (
    <Link href={href} className={`${base} ${styles} ${className}`.trim()}>
      <span className="relative z-10">{children}</span>
      {icon === "arrow-right" && (
        <svg
          width="14"
          height="14"
          viewBox="0 0 16 16"
          fill="none"
          aria-hidden="true"
          className="relative z-10 shrink-0"
        >
          <path
            d="M3.5 8H12.5M12.5 8L8.75 4.25M12.5 8L8.75 11.75"
            stroke="currentColor"
            strokeWidth="1.7"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      )}
      {icon === "spark" && (
        <svg
          width="14"
          height="14"
          viewBox="0 0 16 16"
          fill="none"
          aria-hidden="true"
          className="relative z-10 shrink-0"
        >
          <path
            d="M8 2L9.5 6.5L14 8L9.5 9.5L8 14L6.5 9.5L2 8L6.5 6.5L8 2Z"
            stroke="currentColor"
            strokeWidth="1.4"
            strokeLinejoin="round"
          />
        </svg>
      )}
    </Link>
  );
}
