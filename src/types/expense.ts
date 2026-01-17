import { GroupResponse } from "./group"
import { UserResponse } from "./user"

export interface CreatePlannedExpenseRequest {
  item: string
  description?: string
  estimated_price: number
  category: string
  priority?: 'low' | 'medium' | 'high'
  group_id?: string
  due_date?: string
}

export interface PlannedExpenseResponse {
  id: string
  item: string
  description?: string
  estimated_price: number
  actual_price?: number
  category: string
  status: 'planned' | 'bought' | 'cancelled'
  priority: 'low' | 'medium' | 'high'
  group_id?: string
  user_id: string
  paid_by?: string
  paid_at?: string
  due_date?: string
  created_at: string
  updated_at: string
  user: UserResponse
  group?: GroupResponse
  payer?: UserResponse
}

export interface UpdatePlannedExpenseRequest {
  item?: string
  description?: string
  estimated_price?: number
  category?: string
  priority?: 'low' | 'medium' | 'high'
  due_date?: string
}

export interface MarkAsBoughtRequest {
  actual_price: number
}