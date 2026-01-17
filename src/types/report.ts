import { TransactionResponse } from "./transaction"

export interface DateRangeRequest {
  start_date: string
  end_date: string
}

export interface MonthlyReportRequest {
  year: number
  month: number
}

export interface MonthlyReportResponse {
  month: string
  year: number
  total_income: number
  total_expenses: number
  net_balance: number
  starting_balance: number
  ending_balance: number
  transactions: TransactionResponse[]
  categories: CategorySummary[]
  sources: SourceSummary[]
}

export interface CategorySummary {
  category: string
  amount: number
  count: number
  percentage: number
}

export interface SourceSummary {
  source: string
  amount: number
  count: number
  percentage: number
}

export interface GroupReportResponse {
  group_id: string
  group_name: string
  period: string
  total_income: number
  total_expenses: number
  net_balance: number
  starting_balance: number
  ending_balance: number
  members: MemberContribution[]
  external_sources: ExternalContribution[]
  expenses: GroupExpenseSummary[]
}

export interface MemberContribution {
  user_id: string
  first_name: string
  last_name: string
  amount: number
  percentage: number
}

export interface ExternalContribution {
  source: string
  amount: number
  percentage: number
}

export interface GroupExpenseSummary {
  category: string
  amount: number
  count: number
  paid_by: string
  payer_name: string
}