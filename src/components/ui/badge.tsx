import type { ComponentProps } from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

const badgeVariants = cva(
  "inline-flex items-center rounded-md border px-2 py-1 text-xs font-medium",
  {
    variants: {
      variant: {
        default: "border-[var(--border)] text-[var(--text-secondary)]",
        success: "border-transparent bg-[var(--success)]/20 text-[#b8e4c3]",
        warning: "border-transparent bg-[var(--warning)]/20 text-[#ffd495]",
        danger: "border-transparent bg-[var(--danger)]/20 text-[#f8c8c3]",
        accent: "border-transparent bg-[var(--accent)]/15 text-[#ffd0b4]",
      },
    },
    defaultVariants: {
      variant: "default",
    },
  },
);

type BadgeProps = ComponentProps<"div"> & VariantProps<typeof badgeVariants>;

export function Badge({ className, variant, ...props }: BadgeProps) {
  return <div className={cn(badgeVariants({ variant }), className)} {...props} />;
}
