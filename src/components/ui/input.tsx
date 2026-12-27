import type { ComponentProps } from "react";
import { cn } from "@/lib/cn";

export interface InputProps extends ComponentProps<"input"> {
  readonly hasError?: boolean;
}

const Input = ({ className, hasError = false, ...props }: InputProps) => (
  <input
    aria-invalid={hasError || undefined}
    className={cn(
      "w-full rounded-sm border bg-surface px-3 py-2 text-sm text-ink placeholder:text-ink-muted",
      "transition-colors duration-150 ease-(--ease-draft)",
      "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-signal",
      "disabled:cursor-not-allowed disabled:opacity-50",
      hasError ? "border-error bg-error-tint/30" : "border-rule hover:border-ink/40",
      className,
    )}
    {...props}
  />
);

export { Input };
