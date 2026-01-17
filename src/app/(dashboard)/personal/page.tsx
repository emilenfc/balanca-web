"use client"

import { useState } from "react"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Plus, Filter } from "lucide-react"
import { TransactionForm } from "@/components/personal/transaction-form"
import { ExpenseForm } from "@/components/personal/expense-form"
import { TransactionTable } from "@/components/personal/transaction-table"
import { ExpenseTable } from "@/components/personal/expense-table"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"

export default function PersonalPage() {
  const [timeframe, setTimeframe] = useState("all")
  const [categoryFilter, setCategoryFilter] = useState("all")

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Personal Finance</h1>
          <p className="text-muted-foreground">
            Manage your personal income, expenses, and planned spending
          </p>
        </div>
        <div className="flex gap-2">
          <TransactionForm
            trigger={
              <Button>
                <Plus className="mr-2 h-4 w-4" />
                Add Transaction
              </Button>
            }
          />
          <ExpenseForm
            trigger={
              <Button variant="outline">
                <Plus className="mr-2 h-4 w-4" />
                Plan Expense
              </Button>
            }
          />
        </div>
      </div>

      <Tabs defaultValue="transactions" className="space-y-4">
        <div className="flex items-center justify-between">
          <TabsList>
            <TabsTrigger value="transactions">Transactions</TabsTrigger>
            <TabsTrigger value="expenses">Planned Expenses</TabsTrigger>
            <TabsTrigger value="reports">Reports</TabsTrigger>
          </TabsList>
          
          <div className="flex items-center gap-2">
            <Select value={timeframe} onValueChange={setTimeframe}>
              <SelectTrigger className="w-[180px]">
                <SelectValue placeholder="Timeframe" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="today">Today</SelectItem>
                <SelectItem value="week">This Week</SelectItem>
                <SelectItem value="month">This Month</SelectItem>
                <SelectItem value="year">This Year</SelectItem>
                <SelectItem value="all">All Time</SelectItem>
              </SelectContent>
            </Select>
            
            <Select value={categoryFilter} onValueChange={setCategoryFilter}>
              <SelectTrigger className="w-[180px]">
                <SelectValue placeholder="Category" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Categories</SelectItem>
                <SelectItem value="food">Food</SelectItem>
                <SelectItem value="transport">Transport</SelectItem>
                <SelectItem value="housing">Housing</SelectItem>
                <SelectItem value="income">Income</SelectItem>
              </SelectContent>
            </Select>
            
            <Button variant="outline" size="icon">
              <Filter className="h-4 w-4" />
            </Button>
          </div>
        </div>

        <TabsContent value="transactions" className="space-y-4">
          <TransactionTable />
        </TabsContent>

        <TabsContent value="expenses" className="space-y-4">
          <ExpenseTable />
        </TabsContent>

        <TabsContent value="reports" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Financial Reports</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid gap-4 md:grid-cols-2">
                <div className="rounded-lg border p-4">
                  <h3 className="font-semibold">Monthly Summary</h3>
                  <p className="text-sm text-muted-foreground">
                    View your monthly income, expenses, and net balance
                  </p>
                  <Button className="mt-4" variant="outline">
                    View Monthly Report
                  </Button>
                </div>
                
                <div className="rounded-lg border p-4">
                  <h3 className="font-semibold">Category Breakdown</h3>
                  <p className="text-sm text-muted-foreground">
                    See where your money goes by category
                  </p>
                  <Button className="mt-4" variant="outline">
                    View Categories
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  )
}