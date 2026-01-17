"use client"

import { OverviewCards } from "@/components/dashboard/overview-cards"
import { RecentTransactions } from "@/components/dashboard/recent-transactions"
import { ExpenseChart } from "@/components/dashboard/expense-chart"
import { GroupList } from "@/components/dashboard/group-list"
import { TransactionForm } from "@/components/personal/transaction-form"
import { ExpenseForm } from "@/components/personal/expense-form"
import { Button } from "@/components/ui/button"
import { Plus, TrendingUp, Wallet, Users } from "lucide-react"
import { useAuth } from "@/lib/hooks/use-auth"
import { CurrencyDisplay } from "@/components/shared/currency-display"

export default function DashboardPage() {
  const { user } = useAuth()

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Dashboard</h1>
          <p className="text-muted-foreground">
            Welcome back, {user?.first_name}! Here&apos;s your financial overview.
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

      <div className="grid gap-4">
        <OverviewCards />
        
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-7">
          <ExpenseChart />
          <RecentTransactions />
        </div>

        <GroupList />
      </div>

      <div className="grid gap-4 md:grid-cols-3">
        <div className="rounded-lg border bg-card p-6">
          <div className="flex items-center gap-4">
            <div className="rounded-full bg-blue-100 p-3">
              <Wallet className="h-6 w-6 text-blue-600" />
            </div>
            <div>
              <p className="text-sm text-muted-foreground">Personal Balance</p>
              <p className="text-2xl font-bold">
                <CurrencyDisplay amount={user?.balance || 0} />
              </p>
            </div>
          </div>
        </div>

        <div className="rounded-lg border bg-card p-6">
          <div className="flex items-center gap-4">
            <div className="rounded-full bg-green-100 p-3">
              <TrendingUp className="h-6 w-6 text-green-600" />
            </div>
            <div>
              <p className="text-sm text-muted-foreground">This Month&apos;s Net</p>
              <p className="text-2xl font-bold text-green-600">
                +<CurrencyDisplay amount={1254300} showSign={false} />
              </p>
            </div>
          </div>
        </div>

        <div className="rounded-lg border bg-card p-6">
          <div className="flex items-center gap-4">
            <div className="rounded-full bg-purple-100 p-3">
              <Users className="h-6 w-6 text-purple-600" />
            </div>
            <div>
              <p className="text-sm text-muted-foreground">Active Groups</p>
              <p className="text-2xl font-bold">3</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}