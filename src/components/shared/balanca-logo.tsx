import { Wallet } from "lucide-react"
import { cn } from "@/lib/utils"

interface BalancaLogoProps {
  className?: string
  showText?: boolean
}

export function BalancaLogo({ className, showText = false }: BalancaLogoProps) {
  return (
    <div className="flex items-center gap-2">
      <div className={cn(
        "flex items-center justify-center rounded-lg bg-gradient-to-br from-blue-600 to-teal-600",
        className
      )}>
        <Wallet className="h-5 w-5 text-white" />
      </div>
      {showText && (
        <span className="text-xl font-bold tracking-tight">BALANCA</span>
      )}
    </div>
  )
}