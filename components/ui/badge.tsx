import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

const badgeVariants = cva(
  "inline-flex items-center rounded-full border px-3 py-1 text-xs font-semibold tracking-wide transition-colors focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2",
  {
    variants: {
      variant: {
        default:
          "border-transparent bg-[#75141D] text-white",
        secondary:
          "border-[#E8DED1] bg-[#F4EEE2] text-[#4A3B32]",
        gold:
          "border-[#C98A2C]/30 bg-[#C98A2C]/10 text-[#9E6A1C]",
        goldFilled:
          "border-transparent bg-gradient-to-r from-[#D98218] to-[#C98A2C] text-white shadow-xs",
        outline: "border-[#75141D] text-[#75141D]",
      },
    },
    defaultVariants: {
      variant: "default",
    },
  }
);

export interface BadgeProps
  extends React.HTMLAttributes<HTMLDivElement>,
    VariantProps<typeof badgeVariants> {}

function Badge({ className, variant, ...props }: BadgeProps) {
  return (
    <div className={cn(badgeVariants({ variant }), className)} {...props} />
  );
}

export { Badge, badgeVariants };
