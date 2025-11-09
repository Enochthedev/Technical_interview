import * as React from "react"
import { cn } from "@/lib/utils"

export interface BadgeProps extends React.HTMLAttributes<HTMLDivElement> {
  variant?: "default" | "success" | "warning"
}

function Badge({ className, variant = "default", ...props }: BadgeProps) {
  return (
    <div
      className={cn(
        "inline-flex items-center rounded-full border px-2.5 py-0.5 text-xs font-semibold transition-colors",
        {
          "bg-blue-100 text-blue-800 border-blue-200": variant === "default",
          "bg-green-100 text-green-800 border-green-200": variant === "success",
          "bg-yellow-100 text-yellow-800 border-yellow-200": variant === "warning",
        },
        className
      )}
      {...props}
    />
  )
}

export { Badge }
