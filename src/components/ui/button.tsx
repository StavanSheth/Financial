
import * as React from "react"
import { Slot } from "@radix-ui/react-slot"
import { cva, type VariantProps } from "class-variance-authority"

import { cn } from "@/lib/utils"

const buttonVariants = cva(
  "inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-md text-sm font-medium ring-offset-background transition-all duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg]:size-4 [&_svg]:shrink-0 shadow-sm hover:shadow-md",
  {
    variants: {
      variant: {
        default: "bg-gradient-to-r from-primary to-primary/80 text-primary-foreground hover:from-primary hover:to-primary/90 shadow-lg hover:shadow-primary/20",
        destructive:
          "bg-gradient-to-r from-destructive to-destructive/90 text-destructive-foreground hover:from-destructive/90 hover:to-destructive shadow-lg hover:shadow-destructive/20",
        outline:
          "border-2 border-input bg-background hover:bg-accent hover:text-accent-foreground shadow-sm hover:shadow-accent/10",
        secondary:
          "bg-gradient-to-r from-secondary to-secondary/80 text-secondary-foreground hover:from-secondary hover:to-secondary/90 shadow-lg hover:shadow-secondary/20",
        ghost: "hover:bg-accent hover:text-accent-foreground",
        link: "text-primary underline-offset-4 hover:underline",
        gradient: "bg-gradient-to-r from-electric-500 via-primary to-secondary hover:from-electric-600 hover:to-primary/90 text-white shadow-lg hover:shadow-xl hover:shadow-primary/20 transition-all duration-300",
        glow: "bg-gradient-to-r from-primary/90 to-electric-500/90 text-white shadow-lg hover:shadow-xl hover:shadow-primary/30 after:absolute after:inset-0 after:rounded-md after:opacity-0 after:transition-opacity hover:after:opacity-100 after:shadow-[0_0_15px_3px] after:shadow-primary/40 relative overflow-hidden",
        fire: "bg-gradient-to-r from-sunset-500 via-sunset-600 to-warning-500 text-white shadow-lg hover:shadow-xl hover:shadow-sunset-500/30 relative overflow-hidden",
        mint: "bg-gradient-to-r from-mint-500 via-mint-600 to-mint-700 text-white shadow-lg hover:shadow-xl hover:shadow-mint-500/30 relative overflow-hidden",
      },
      size: {
        default: "h-10 px-4 py-2",
        sm: "h-9 rounded-md px-3",
        lg: "h-11 rounded-md px-8",
        icon: "h-10 w-10",
      },
    },
    defaultVariants: {
      variant: "default",
      size: "default",
    },
  }
)

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof buttonVariants> {
  asChild?: boolean
}

const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant, size, asChild = false, ...props }, ref) => {
    const Comp = asChild ? Slot : "button"
    return (
      <Comp
        className={cn(buttonVariants({ variant, size, className }))}
        ref={ref}
        {...props}
      />
    )
  }
)
Button.displayName = "Button"

export { Button, buttonVariants }

