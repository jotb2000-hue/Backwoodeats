import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

const badgeVariants = cva(
  "inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-[0.68rem] font-bold uppercase tracking-wider",
  {
    variants: {
      variant: {
        popular: "bg-ember/15 text-ember-soft ring-1 ring-ember/30",
        signature: "bg-gold/15 text-gold-soft ring-1 ring-gold/30",
        neutral: "bg-white/10 text-cream ring-1 ring-white/15",
        solid: "bg-ember-gradient text-primary-foreground",
      },
    },
    defaultVariants: {
      variant: "neutral",
    },
  },
);

export interface BadgeProps
  extends React.HTMLAttributes<HTMLSpanElement>,
    VariantProps<typeof badgeVariants> {}

function Badge({ className, variant, ...props }: BadgeProps) {
  return (
    <span className={cn(badgeVariants({ variant }), className)} {...props} />
  );
}

export { Badge, badgeVariants };
