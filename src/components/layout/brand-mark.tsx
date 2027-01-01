import { cn } from "@/lib/cn";

interface BrandMarkProps {
  readonly className?: string;
  readonly priority?: boolean;
}

const BrandMark = ({ className }: BrandMarkProps) => (
  <span
    translate="no"
    className={cn(
      "inline-flex items-center gap-2 font-sans text-[15px] font-semibold tracking-[-0.04em] text-ink",
      className,
    )}
  >
    <svg
      width="18"
      height="18"
      viewBox="0 0 24 24"
      fill="none"
      aria-hidden="true"
      className="shrink-0"
    >
      <rect x="3" y="3" width="11" height="11" rx="2" stroke="currentColor" strokeWidth="2" />
      <rect x="10" y="10" width="11" height="11" rx="2" fill="currentColor" />
    </svg>
    <span>
      JAMES<span className="text-signal">.</span>
    </span>
  </span>
);

export { BrandMark };
