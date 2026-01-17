"use client"

import { useState } from "react"
import { MoreHorizontal, ArrowUpRight, ArrowDownRight } from "lucide-react"
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { CurrencyDisplay } from "@/components/shared/currency-display"
import { cn, formatDate } from "@/lib/utils"

const transactions = [
  {
    id: "1",
    description: "Freelance Payment",
    category: "Income",
    amount: 150000, // $1,500.00
    type: "CREDIT",
    date: "2024-01-15T10:30:00Z",
    source: "Upwork",
  },
  {
    id: "2",
    description: "Grocery Shopping",
    category: "Food",
    amount: -7500, // -$75.00
    type: "DEBIT",
    date: "2024-01-14T16:45:00Z",
    source: "Walmart",
  },
  {
    id: "3",
    description: "Home Rent",
    category: "Housing",
    amount: -80000, // -$800.00
    type: "DEBIT",
    date: "2024-01-13T09:00:00Z",
    source: "Landlord",
  },
  {
    id: "4",
    description: "Group Contribution",
    category: "Transfer",
    amount: -20000, // -$200.00
    type: "DEBIT",
    date: "2024-01-12T14:20:00Z",
    source: "Home Group",
  },
  {
    id: "5",
    description: "Salary",
    category: "Income",
    amount: 300000, // $3,000.00
    type: "CREDIT",
    date: "2024-01-10T08:00:00Z",
    source: "Company",
  },
]

export function RecentTransactions() {
  const [showAll, setShowAll] = useState(false)
  const displayTransactions = showAll ? transactions : transactions.slice(0, 3)

  return (
    <Card className="col-span-1 md:col-span-2">
      <CardHeader>
        <div className="flex items-center justify-between">
          <div>
            <CardTitle>Recent Transactions</CardTitle>
            <CardDescription>
              Your recent income and expenses
            </CardDescription>
          </div>
          <Button
            variant="ghost"
            size="sm"
            onClick={() => setShowAll(!showAll)}
          >
            {showAll ? "Show Less" : "View All"}
          </Button>
        </div>
      </CardHeader>
      <CardContent>
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Description</TableHead>
              <TableHead>Category</TableHead>
              <TableHead>Source</TableHead>
              <TableHead className="text-right">Amount</TableHead>
              <TableHead className="text-right">Date</TableHead>
              <TableHead className="w-[50px]"></TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {displayTransactions.map((transaction) => (
              <TableRow key={transaction.id}>
                <TableCell className="font-medium">
                  <div className="flex items-center gap-2">
                    {transaction.type === "CREDIT" ? (
                      <ArrowUpRight className="h-4 w-4 text-green-600" />
                    ) : (
                      <ArrowDownRight className="h-4 w-4 text-red-600" />
                    )}
                    {transaction.description}
                  </div>
                </TableCell>
                <TableCell>
                  <Badge
                    variant="outline"
                    className={cn(
                      transaction.category === "Income"
                        ? "bg-green-50 text-green-700"
                        : "bg-gray-50"
                    )}
                  >
                    {transaction.category}
                  </Badge>
                </TableCell>
                <TableCell className="text-muted-foreground">
                  {transaction.source}
                </TableCell>
                <TableCell className="text-right">
                  <CurrencyDisplay
                    amount={transaction.amount}
                    showSign
                    showColor
                  />
                </TableCell>
                <TableCell className="text-right text-sm text-muted-foreground">
                  {formatDate(transaction.date)}
                </TableCell>
                <TableCell>
                  <Button variant="ghost" size="icon">
                    <MoreHorizontal className="h-4 w-4" />
                  </Button>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </CardContent>
    </Card>
  )
}