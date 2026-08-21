import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

const buttonVariants = cva(
  "inline-flex items-center justify-center whitespace-nowrap rounded-lg text-sm font-medium transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C98A2C] focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 active:scale-[0.98]",
  {
    variants: {
      variant: {
        default:
          "bg-[#75141D] text-white hover:bg-[#8D1924] shadow-md hover:shadow-lg shadow-[#75141D]/20",
        gold:
          "bg-gradient-to-r from-[#D98218] via-[#C98A2C] to-[#9E6A1C] text-white font-semibold shadow-md hover:shadow-lg shadow-[#C98A2C]/25 hover:brightness-105",
        outline:
          "border border-[#75141D] text-[#75141D] bg-transparent hover:bg-[#75141D]/5",
        outlineGold:
          "border border-[#C98A2C] text-[#9E6A1C] bg-white/80 backdrop-blur-xs hover:bg-[#C98A2C]/10",
        secondary:
          "bg-[#F4EEE2] text-[#4A3B32] hover:bg-[#EAE1D2] border border-[#E8DED1]",
        ghost: "hover:bg-[#75141D]/10 text-[#75141D]",
        link: "text-[#75141D] underline-offset-4 hover:underline p-0 h-auto",
        white: "bg-white text-[#75141D] hover:bg-neutral-100 shadow-md font-semibold",
      },
      size: {
        default: "h-11 px-5 py-2.5",
        sm: "h-9 rounded-md px-3 text-xs",
        lg: "h-13 rounded-xl px-7 text-base font-semibold",
        icon: "h-10 w-10",
      },
    },
    defaultVariants: {
      variant: "default",
      size: "default",
    },
  }
);

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof buttonVariants> {
  asChild?: boolean;
}

const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant, size, ...props }, ref) => {
    return (
      <button
        className={cn(buttonVariants({ variant, size, className }))}
        ref={ref}
        {...props}
      />
    );
  }
);
Button.displayName = "Button";

export { Button, buttonVariants };
