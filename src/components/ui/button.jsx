import * as React from "react"
import { Slot } from "@radix-ui/react-slot"
import { cva } from "class-variance-authority"
import { cn } from "@/lib/utils"

const buttonVariants = cva(
  "inline-flex items-center justify-center gap-2 whitespace-nowrap transition-all duration-300 ease-out focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg]:size-4 [&_svg]:shrink-0 active:scale-95 hover:-translate-y-0.5 hover:shadow-xl w-fit",
  {
    variants: {
      variant: {
        proSolid: "bg-primary text-primary-foreground hover:bg-primary/90 hover:brightness-110 rounded-none border-none shadow-md",
        proOutline: "bg-transparent border border-accent text-accent hover:bg-accent/15 hover:border-accent/80 rounded-none shadow-sm",
        ghost: "hover:bg-accent hover:text-accent-foreground",
      },
      size: {
        default: "h-10 px-4 py-2",
        pro: "h-12 lg:h-14 px-8 text-xs lg:text-sm font-medium uppercase tracking-[0.2em]",
      },
    },
    defaultVariants: {
      variant: "proSolid",
      size: "pro",
    },
  }
)

const Button = React.forwardRef(({ className, variant, size, asChild = false, ...props }, ref) => {
  const Comp = asChild ? Slot : "button"
  return (
    <Comp
      className={cn(buttonVariants({ variant, size, className }))}
      ref={ref}
      {...props}
    />
  )
})
Button.displayName = "Button"

export { Button, buttonVariants }