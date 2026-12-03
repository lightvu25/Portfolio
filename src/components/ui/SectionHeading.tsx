import type { ReactNode } from "react";

interface SectionHeadingProps {
  index?: string;
  eyebrow?: string;
  title: ReactNode;
  description?: ReactNode;
  as?: "h1" | "h2";
  align?: "left" | "center" | "split";
}

export function SectionHeading({
  title,
  as: HeadingTag = "h2",
  align = "left",
}: SectionHeadingProps) {
  const isCenter = align === "center";

  return (
    <div
      data-ws-section-head=""
      className={
        isCenter
          ? "mx-auto max-w-3xl space-y-2 text-center sm:space-y-2.5"
          : "space-y-2 sm:space-y-2.5"
      }
    >
      <div className="overflow-hidden pb-0.5">
        <HeadingTag
          data-ws-head-title=""
          className={
            HeadingTag === "h1"
              ? "font-display text-[clamp(1.8rem,min(4vw,5.2svh),3.25rem)] leading-[1.06] font-bold tracking-[-0.035em] text-ink"
              : "font-display text-[clamp(1.6rem,min(3vw,4.3svh),2.75rem)] leading-[1.08] font-bold tracking-[-0.03em] text-ink"
          }
        >
          {title}
        </HeadingTag>
      </div>

      <div
        data-ws-rule=""
        aria-hidden="true"
        className={`h-px w-full bg-gradient-to-r from-accent/35 via-sky-400/25 to-transparent ${
          isCenter ? "origin-center" : "origin-left"
        }`}
      />
    </div>
  );
}
