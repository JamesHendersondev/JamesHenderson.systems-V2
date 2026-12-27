import type { ReactNode } from "react";
import { BreakableHeading } from "@/components/ui/breakable-heading";
import { cn } from "@/lib/cn";

interface SectionIndexProps {
  readonly index?: string;
  readonly label: string;
  readonly heading?: string;
  readonly headingId?: string;
  readonly headingLevel?: "h1" | "h2";
  readonly subtitle?: string;
  readonly aside?: ReactNode;
  readonly className?: string;
}

const SectionIndex = ({
  index,
  label,
  heading,
  headingId,
  headingLevel = "h2",
  subtitle,
  aside,
  className,
}: SectionIndexProps) => {
  const HeadingTag = headingLevel;
  const headingClass =
    headingLevel === "h1"
      ? "text-[clamp(2.5rem,5.4vw,4.75rem)] font-semibold leading-[0.98] tracking-[-0.04em] text-balance text-ink"
      : "text-[clamp(1.75rem,3.2vw,2.75rem)] font-semibold leading-[1.06] tracking-[-0.03em] text-balance text-ink";

  return (
    <div
      className={cn("flex flex-col gap-4 md:flex-row md:items-end md:justify-between", className)}
    >
      <div className="space-y-3">
        <p className="font-mono text-xs font-medium uppercase tracking-[0.06em] text-ink-muted tabular-nums">
          {index !== undefined ? `${index} · ${label}` : label}
        </p>
        {heading !== undefined ? (
          <HeadingTag id={headingId} className={headingClass}>
            <BreakableHeading text={heading} />
          </HeadingTag>
        ) : null}
        {subtitle !== undefined ? (
          <p className="max-w-[62ch] text-base leading-[1.62] text-pretty text-ink-body">
            {subtitle}
          </p>
        ) : null}
      </div>
      {aside !== undefined ? <div className="shrink-0">{aside}</div> : null}
    </div>
  );
};

export { SectionIndex };
