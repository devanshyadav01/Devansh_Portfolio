import * as React from "react"
import { Slot } from "@radix-ui/react-slot"
import { cva, type VariantProps } from "class-variance-authority"
import { cn } from "@/lib/utils"

const buttonVariants = cva(
  "inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-lg text-sm font-semibold ring-offset-background transition-all duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg]:size-4 [&_svg]:shrink-0 font-rajdhani tracking-wide",
  {
    variants: {
      variant: {
        default: "bg-primary text-primary-foreground hover:bg-primary/90 shadow-[0_0_20px_hsl(185_100%_50%/0.4)] hover:shadow-[0_0_30px_hsl(185_100%_50%/0.6)]",
        destructive: "bg-destructive text-destructive-foreground hover:bg-destructive/90",
        outline: "border border-primary/50 bg-transparent text-primary hover:bg-primary/10 hover:border-primary shadow-[0_0_15px_hsl(185_100%_50%/0.2)] hover:shadow-[0_0_25px_hsl(185_100%_50%/0.4)]",
        secondary: "bg-secondary text-secondary-foreground hover:bg-secondary/80 shadow-[0_0_20px_hsl(270_100%_65%/0.4)]",
        ghost: "hover:bg-muted hover:text-foreground",
        link: "text-primary underline-offset-4 hover:underline",
        cyber: "relative bg-gradient-to-r from-primary to-secondary text-primary-foreground overflow-hidden before:absolute before:inset-0 before:bg-gradient-to-r before:from-secondary before:to-primary before:opacity-0 before:transition-opacity before:duration-300 hover:before:opacity-100 before:z-0 [&>*]:relative [&>*]:z-10",
        glass: "bg-muted/40 backdrop-blur-xl border border-primary/30 text-foreground hover:bg-muted/60 hover:border-primary/50 shadow-[0_0_20px_hsl(185_100%_50%/0.2)]",
        hero: "px-8 py-6 text-lg bg-primary text-primary-foreground font-orbitron font-bold tracking-wider shadow-[0_0_30px_hsl(185_100%_50%/0.5)] hover:shadow-[0_0_50px_hsl(185_100%_50%/0.7)] hover:scale-105 transform",
        heroOutline: "px-8 py-6 text-lg border-2 border-primary bg-transparent text-primary font-orbitron font-bold tracking-wider shadow-[0_0_20px_hsl(185_100%_50%/0.3)] hover:bg-primary/10 hover:shadow-[0_0_40px_hsl(185_100%_50%/0.5)] hover:scale-105 transform",
      },
      size: {
        default: "h-10 px-4 py-2",
        sm: "h-9 rounded-md px-3",
        lg: "h-11 rounded-md px-8",
        icon: "h-10 w-10",
        xl: "h-14 px-10 text-lg",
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
