"use client"

import { ArrowDown, ArrowUp, TrendingUp, Wallet, Users, Calendar } from "lucide-react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { CurrencyDisplay } from "@/components/shared/currency-display"
import { cn } from "@/lib/utils"

interface OverviewCardProps {
  title: string
  value: number
  change?: number
  icon: React.ComponentType<{ className?: string }>
  iconColor: string
  iconBg: string
}

function OverviewCard({
  title,
  value,
  change,
  icon: Icon,
  iconColor,
  iconBg,
}: OverviewCardProps) {
  const isPositive = change && change >= 0

  return (
    <Card>
      <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
        <CardTitle className="text-sm font-medium">{title}</CardTitle>
        <div className={cn("rounded-full p-2", iconBg)}>
          <Icon className={cn("h-4 w-4", iconColor)} />
        </div>
      </CardHeader>
      <CardContent>
        <div className="text-2xl font-bold">
          <CurrencyDisplay amount={value} />
        </div>
        {change !== undefined && (
          <p className="text-xs text-muted-foreground flex items-center">
            {isPositive ? (
              <ArrowUp className="mr-1 h-3 w-3 text-green-600" />
            ) : (
              <ArrowDown className="mr-1 h-3 w-3 text-red-600" />
            )}
            <span className={cn(isPositive ? "text-green-600" : "text-red-600")}>
              {Math.abs(change)}% {isPositive ? "increase" : "decrease"}
            </span>{" "}
            from last month
          </p>
        )}
      </CardContent>
    </Card>
  )
}

export function OverviewCards() {
  const cards = [
    {
      title: "Total Balance",
      value: 1254300, // $12,543.00
      change: 12.5,
      icon: Wallet,
      iconColor: "text-blue-600",
      iconBg: "bg-blue-100",
    },
    {
      title: "Monthly Income",
      value: 450000, // $4,500.00
      change: 8.2,
      icon: ArrowUp,
      iconColor: "text-green-600",
      iconBg: "bg-green-100",
    },
    {
      title: "Monthly Expenses",
      value: -325000, // -$3,250.00
      change: -3.1,
      icon: ArrowDown,
      iconColor: "text-red-600",
      iconBg: "bg-red-100",
    },
    {
      title: "Group Contributions",
      value: 75000, // $750.00
      change: 25.0,
      icon: Users,
      iconColor: "text-purple-600",
      iconBg: "bg-purple-100",
    },
  ]

  return (
    <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
      {cards.map((card) => (
        <OverviewCard key={card.title} {...card} />
      ))}
    </div>
  )
}