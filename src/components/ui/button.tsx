import { Slot } from "@radix-ui/react-slot";
import { cva, type VariantProps } from "class-variance-authority";
import type { ComponentProps } from "react";
import { cn } from "@/lib/cn";

const buttonVariants = cva(
  [
    "inline-flex items-center justify-center gap-2 whitespace-nowrap font-medium",
    "transition-colors duration-150 ease-[var(--ease-draft)]",
    "disabled:pointer-events-none disabled:opacity-50",
    "rounded-[4px] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-signal",
  ],
  {
    variants: {
      variant: {
        primary: "bg-ink text-canvas hover:bg-ink/90 border border-ink",
        outline:
          "border border-rule bg-surface text-ink hover:bg-canvas-subtle hover:border-ink/40",
        ghost: "text-ink-body hover:bg-canvas-subtle hover:text-ink border border-transparent",
        link: "text-signal-text underline-offset-4 hover:underline p-0 h-auto border-0",
      },
      size: {
        sm: "px-3 py-1.5 text-sm min-h-9",
        md: "px-4 py-2 text-sm min-h-10",
        lg: "px-5 py-2.5 text-sm min-h-11",
        icon: "h-9 w-9 p-0",
      },
    },
    defaultVariants: {
      variant: "primary",
      size: "md",
    },
  },
);

export interface ButtonProps extends ComponentProps<"button">, VariantProps<typeof buttonVariants> {
  readonly asChild?: boolean;
}

const Button = ({
  className,
  variant,
  size,
  asChild = false,
  type = "button",
  ...props
}: ButtonProps) => {
  const Comp = asChild ? Slot : "button";
  return (
    <Comp
      className={cn(buttonVariants({ variant, size }), className)}
      {...(!asChild ? { type } : {})}
      {...props}
    />
  );
};

export { Button, buttonVariants };
