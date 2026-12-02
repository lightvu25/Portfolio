interface TagProps {
  label: string;
  tone?: "neutral" | "accent";
}

export function Tag({ label, tone = "neutral" }: TagProps) {
  return (
    <span
      className={`inline-flex items-center rounded-full px-3 py-1 text-xs font-medium backdrop-blur-md ${
        tone === "accent"
          ? "border border-accent/22 bg-white/22 text-accent"
          : "lg-pill text-ink-muted"
      }`}
    >
      {label}
    </span>
  );
}
