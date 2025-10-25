import * as React from "react";
import { Slot } from "@radix-ui/react-slot";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

const magicalButtonVariants = cva(
  "inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-md text-sm font-magical font-semibold transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg]:size-4 [&_svg]:shrink-0",
  {
    variants: {
      variant: {
        spellbook: "bg-gradient-magic text-primary-foreground hover:shadow-[0_0_30px_hsl(var(--primary-glow)/0.6)] hover:scale-105 border-2 border-primary/50",
        enchanted: "bg-gradient-spell text-foreground hover:shadow-[0_0_25px_hsl(var(--accent-glow)/0.5)] hover:scale-105 border-2 border-accent/40",
        potion: "bg-card text-foreground border-2 border-primary/30 hover:border-primary hover:shadow-[0_0_20px_hsl(var(--primary)/0.4)] hover:bg-card/80",
        ghost: "text-primary hover:bg-primary/10 hover:text-primary-glow border border-primary/30 hover:border-primary",
      },
      size: {
        default: "h-10 px-6 py-2",
        sm: "h-9 rounded-md px-4",
        lg: "h-12 rounded-md px-8 text-base",
        icon: "h-10 w-10",
      },
    },
    defaultVariants: {
      variant: "spellbook",
      size: "default",
    },
  }
);

export interface MagicalButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof magicalButtonVariants> {
  asChild?: boolean;
}

const MagicalButton = React.forwardRef<HTMLButtonElement, MagicalButtonProps>(
  ({ className, variant, size, asChild = false, ...props }, ref) => {
    const Comp = asChild ? Slot : "button";
    return (
      <Comp
        className={cn(magicalButtonVariants({ variant, size, className }))}
        ref={ref}
        {...props}
      />
    );
  }
);
MagicalButton.displayName = "MagicalButton";

export { MagicalButton, magicalButtonVariants };
