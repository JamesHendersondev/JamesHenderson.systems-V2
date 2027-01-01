import { Slot } from "@radix-ui/react-slot";
import { cva, type VariantProps } from "class-variance-authority";
import type { ComponentProps } from "react";
import { cn } from "@/lib/cn";

const buttonVariants = cva(
  [
    "pressable inline-flex items-center justify-center gap-2 whitespace-nowrap font-medium",
    "disabled:pointer-events-none disabled:opacity-50",
    "rounded-full focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-signal",
  ],
  {
    variants: {
      variant: {
        primary: "border border-ink bg-ink text-canvas hover:bg-ink/90",
        outline:
          "border border-rule bg-surface text-ink hover:border-ink/40 hover:bg-canvas-subtle",
        ghost: "border border-transparent text-ink-body hover:bg-canvas-subtle hover:text-ink",
        link: "h-auto border-0 p-0 text-signal-text underline-offset-4 hover:underline",
      },
      size: {
        sm: "min-h-8.5 px-3.5 py-1.5 text-sm",
        md: "min-h-10 px-5 py-2 text-sm",
        lg: "min-h-11 px-6 py-2.5 text-sm",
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
