import { GroupResponse } from "./group"
import { UserResponse } from "./user"

export interface CreateTransactionRequest {
  type: 'CREDIT' | 'DEBIT'
  amount: number
  category: string
  source: string
  description?: string
  group_id?: string
  paid_by?: string
  planned_expense_id?: string
}

export interface TransactionResponse {
  id: string
  owner_type: 'USER' | 'GROUP'
  owner_id: string
  type: 'CREDIT' | 'DEBIT'
  amount: number
  balance: number
  category: string
  source: string
  description?: string
  created_at: string
  group_id?: string
  paid_by?: string
  planned_expense_id?: string
  group?: GroupResponse
  payer?: UserResponse
}

export interface PayGroupExpenseRequest {
  planned_expense_id: string
  actual_price: number
  description?: string
}