import { cn, formatCurrency } from "@/lib/utils"

interface CurrencyDisplayProps {
  amount: number
  className?: string
  showSign?: boolean
  showColor?: boolean
}

export function CurrencyDisplay({
  amount,
  className,
  showSign = false,
  showColor = false,
}: CurrencyDisplayProps) {
  const isPositive = amount >= 0
  const sign = showSign ? (isPositive ? "+" : "-") : ""
  const absAmount = Math.abs(amount)
  
  const colorClass = showColor
    ? isPositive
      ? "text-green-600"
      : "text-red-600"
    : ""

  return (
    <span className={cn("font-medium", colorClass, className)}>
      {sign}
      {formatCurrency(absAmount)}
    </span>
  )
}