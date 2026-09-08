import * as React from "react"
import { Slot } from "@radix-ui/react-slot"
import { cva, type VariantProps } from "class-variance-authority"

import { cn } from "@/lib/utils"

const buttonVariants = cva(
  "inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-none font-mono text-xs uppercase tracking-[0.18em] ring-offset-background transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg]:size-4 [&_svg]:shrink-0",
  {
    variants: {
      variant: {
        // stamped: pinned accent ink, double-rule outline, drops a hard shadow
        default:
          "bg-accent text-accent-foreground border border-accent outline outline-1 outline-offset-2 outline-accent/50 hover:translate-x-[-1px] hover:translate-y-[-1px] hover:shadow-[3px_3px_0_hsl(var(--foreground)/0.25)] active:translate-x-0 active:translate-y-0 active:shadow-none",
        destructive:
          "bg-destructive text-destructive-foreground border border-destructive outline outline-1 outline-offset-2 outline-destructive/50 hover:bg-destructive/90",
        // queued: awaiting a stamp — hairline outline that takes accent ink on hover
        outline:
          "border border-foreground/45 bg-transparent text-foreground hover:border-accent hover:text-accent hover:bg-accent/[0.08]",
        secondary:
          "bg-secondary text-secondary-foreground border border-manila/60 hover:bg-secondary/80",
        ghost: "hover:bg-muted text-foreground",
        link: "text-foreground underline-offset-4 hover:text-accent hover:underline",
      },
      size: {
        default: "h-10 px-5 py-2",
        sm: "h-9 px-3",
        lg: "h-11 px-8",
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
