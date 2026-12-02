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
      className={isCenter ? "mx-auto max-w-3xl space-y-3 text-center" : "space-y-3"}
    >
      <div className="overflow-hidden pb-1">
        <HeadingTag
          data-ws-head-title=""
          className={
            HeadingTag === "h1"
              ? "font-display text-3xl font-bold tracking-[-0.035em] text-ink sm:text-5xl lg:text-[3.25rem] lg:leading-[1.06]"
              : "font-display text-3xl font-bold tracking-[-0.03em] text-ink sm:text-4xl lg:text-[2.75rem] lg:leading-[1.1]"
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
