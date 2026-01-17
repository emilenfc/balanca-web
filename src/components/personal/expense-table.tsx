"use client"

import { useState, useEffect } from "react"
import { MoreHorizontal, Calendar, CheckCircle, XCircle, Edit, Trash2 } from "lucide-react"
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
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { CurrencyDisplay } from "@/components/shared/currency-display"
import { EmptyState } from "@/components/shared/empty-state"
import { LoadingSpinner } from "@/components/shared/loading-spinner"
import { cn, formatDate } from "@/lib/utils"
import { expensesApi } from "@/lib/api/expenses"
import { useToast } from "@/lib/hooks/use-toast"
import type { PlannedExpenseResponse } from "@/types/expense"

export function ExpenseTable() {
  const [expenses, setExpenses] = useState<PlannedExpenseResponse[]>([])
  const [isLoading, setIsLoading] = useState(true)
  const [page, setPage] = useState(1)
  const [total, setTotal] = useState(0)
  const [showMarkDialog, setShowMarkDialog] = useState(false)
  const [selectedExpense, setSelectedExpense] = useState<PlannedExpenseResponse | null>(null)
  const [actualPrice, setActualPrice] = useState("")
  const { toast } = useToast()

  const limit = 10

  useEffect(() => {
    fetchExpenses()
  }, [page])

  const fetchExpenses = async () => {
    try {
      setIsLoading(true)
      const data = await expensesApi.getPersonalExpenses("", page, limit)
      setExpenses(data.expenses)
      setTotal(data.total)
    } catch (error) {
      toast({
        title: "Error",
        description: "Failed to load expenses",
        variant: "destructive",
      })
    } finally {
      setIsLoading(false)
    }
  }

  const handleMarkAsBought = async () => {
    if (!selectedExpense || !actualPrice) return

    try {
      const price = Math.round(parseFloat(actualPrice) * 100)
      await expensesApi.markAsBought(selectedExpense.id, { actual_price: price })
      
      toast({
        title: "Expense marked as bought",
        description: "The expense has been marked as bought",
        variant: "success",
      })

      setShowMarkDialog(false)
      setSelectedExpense(null)
      setActualPrice("")
      fetchExpenses()
    } catch (error) {
      toast({
        title: "Error",
        description: "Failed to mark expense as bought",
        variant: "destructive",
      })
    }
  }

  const handleMarkAsCancelled = async (expenseId: string) => {
    try {
      await expensesApi.markAsCancelled(expenseId)
      
      toast({
        title: "Expense cancelled",
        description: "The expense has been marked as cancelled",
        variant: "success",
      })

      fetchExpenses()
    } catch (error) {
      toast({
        title: "Error",
        description: "Failed to cancel expense",
        variant: "destructive",
      })
    }
  }

  if (isLoading) {
    return (
      <Card>
        <CardContent className="flex items-center justify-center py-10">
          <LoadingSpinner />
        </CardContent>
      </Card>
    )
  }

  if (expenses.length === 0) {
    return (
      <Card>
        <CardContent className="py-10">
          <EmptyState
            icon={Calendar}
            title="No planned expenses"
            description="Start planning your expenses to track your spending intentions"
          />
        </CardContent>
      </Card>
    )
  }

  const totalPages = Math.ceil(total / limit)

  const getStatusBadge = (status: string) => {
    switch (status) {
      case "planned":
        return <Badge variant="outline">Planned</Badge>
      case "bought":
        return <Badge className="bg-green-100 text-green-800">Bought</Badge>
      case "cancelled":
        return <Badge variant="destructive">Cancelled</Badge>
      default:
        return <Badge>{status}</Badge>
    }
  }

  const getPriorityBadge = (priority: string) => {
    switch (priority) {
      case "high":
        return <Badge variant="destructive">High</Badge>
      case "medium":
        return <Badge className="bg-amber-100 text-amber-800">Medium</Badge>
      case "low":
        return <Badge variant="outline">Low</Badge>
      default:
        return <Badge>{priority}</Badge>
    }
  }

  return (
    <>
      <Card>
        <CardHeader>
          <CardTitle>Planned Expenses</CardTitle>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Item</TableHead>
                <TableHead>Category</TableHead>
                <TableHead>Priority</TableHead>
                <TableHead className="text-right">Estimated</TableHead>
                <TableHead className="text-right">Actual</TableHead>
                <TableHead>Status</TableHead>
                <TableHead>Due Date</TableHead>
                <TableHead className="w-[50px]"></TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {expenses.map((expense) => (
                <TableRow key={expense.id}>
                  <TableCell>
                    <div>
                      <div className="font-medium">{expense.item}</div>
                      {expense.description && (
                        <div className="text-sm text-muted-foreground">
                          {expense.description}
                        </div>
                      )}
                    </div>
                  </TableCell>
                  <TableCell>
                    <Badge variant="outline">{expense.category}</Badge>
                  </TableCell>
                  <TableCell>{getPriorityBadge(expense.priority)}</TableCell>
                  <TableCell className="text-right">
                    <CurrencyDisplay amount={expense.estimated_price} />
                  </TableCell>
                  <TableCell className="text-right">
                    {expense.actual_price ? (
                      <CurrencyDisplay amount={expense.actual_price} />
                    ) : (
                      "-"
                    )}
                  </TableCell>
                  <TableCell>{getStatusBadge(expense.status)}</TableCell>
                  <TableCell className="text-sm text-muted-foreground">
                    {expense.due_date ? formatDate(expense.due_date) : "-"}
                  </TableCell>
                  <TableCell>
                    <DropdownMenu>
                      <DropdownMenuTrigger asChild>
                        <Button variant="ghost" size="icon">
                          <MoreHorizontal className="h-4 w-4" />
                        </Button>
                      </DropdownMenuTrigger>
                      <DropdownMenuContent align="end">
                        <DropdownMenuItem>
                          <Edit className="mr-2 h-4 w-4" />
                          Edit
                        </DropdownMenuItem>
                        {expense.status === "planned" && (
                          <>
                            <DropdownMenuItem
                              onClick={() => {
                                setSelectedExpense(expense)
                                setActualPrice((expense.estimated_price / 100).toString())
                                setShowMarkDialog(true)
                              }}
                            >
                              <CheckCircle className="mr-2 h-4 w-4" />
                              Mark as Bought
                            </DropdownMenuItem>
                            <DropdownMenuItem
                              onClick={() => handleMarkAsCancelled(expense.id)}
                            >
                              <XCircle className="mr-2 h-4 w-4" />
                              Cancel
                            </DropdownMenuItem>
                          </>
                        )}
                        <DropdownMenuSeparator />
                        <DropdownMenuItem className="text-destructive">
                          <Trash2 className="mr-2 h-4 w-4" />
                          Delete
                        </DropdownMenuItem>
                      </DropdownMenuContent>
                    </DropdownMenu>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>

          {totalPages > 1 && (
            <div className="mt-4 flex items-center justify-between">
              <p className="text-sm text-muted-foreground">
                Showing {(page - 1) * limit + 1} to {Math.min(page * limit, total)} of {total} expenses
              </p>
              <div className="flex gap-2">
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => setPage(page - 1)}
                  disabled={page === 1}
                >
                  Previous
                </Button>
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => setPage(page + 1)}
                  disabled={page === totalPages}
                >
                  Next
                </Button>
              </div>
            </div>
          )}
        </CardContent>
      </Card>

      <Dialog open={showMarkDialog} onOpenChange={setShowMarkDialog}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Mark as Bought</DialogTitle>
            <DialogDescription>
              Enter the actual price paid for {selectedExpense?.item}
            </DialogDescription>
          </DialogHeader>
          <div className="space-y-4">
            <div>
              <Label htmlFor="actual-price">Actual Price</Label>
              <Input
                id="actual-price"
                type="number"
                step="0.01"
                placeholder="0.00"
                value={actualPrice}
                onChange={(e) => setActualPrice(e.target.value)}
              />
              <p className="mt-1 text-sm text-muted-foreground">
                Estimated: <CurrencyDisplay amount={selectedExpense?.estimated_price || 0} />
              </p>
            </div>
          </div>
          <DialogFooter>
            <Button
              variant="outline"
              onClick={() => setShowMarkDialog(false)}
            >
              Cancel
            </Button>
            <Button onClick={handleMarkAsBought}>
              Mark as Bought
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </>
  )
}