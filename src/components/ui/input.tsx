import type { ComponentProps } from "react";
import { cn } from "@/lib/cn";

export interface InputProps extends ComponentProps<"input"> {
  readonly hasError?: boolean;
}

const Input = ({ className, hasError = false, ...props }: InputProps) => (
  <input
    aria-invalid={hasError || undefined}
    className={cn(
      "w-full touch-manipulation rounded-lg border bg-surface px-3.5 py-2.5 text-base text-ink sm:text-sm",
      "transition-colors duration-150 ease-out-expo",
      "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-signal",
      "disabled:cursor-not-allowed disabled:opacity-50",
      hasError ? "border-error bg-error-tint/40" : "border-rule hover:border-ink/35",
      className,
    )}
    {...props}
  />
);

export { Input };
