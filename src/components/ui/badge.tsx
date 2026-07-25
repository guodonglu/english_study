import { cva, type VariantProps } from "class-variance-authority";
import { forwardRef, type HTMLAttributes } from "react";
import { cn } from "../../lib/utils";

const badgeVariants = cva("inline-flex items-center rounded-full border px-2.5 py-1 font-mono text-[10px] font-semibold tracking-wide transition-colors", {
  variants: {
    variant: {
      default: "border-ink/10 bg-ink/7 text-ink/65",
      outline: "border-ink/15 bg-transparent text-ink/55",
      accent: "border-paper/20 bg-paper/5 text-paper/60",
    },
  },
  defaultVariants: { variant: "default" },
});

export interface BadgeProps extends HTMLAttributes<HTMLDivElement>, VariantProps<typeof badgeVariants> {}

export const Badge = forwardRef<HTMLDivElement, BadgeProps>(function Badge({ className, variant, ...props }, ref) {
  return <div ref={ref} className={cn(badgeVariants({ variant }), className)} {...props} />;
});

export { badgeVariants };
