import { api } from './client'
import {
  CreatePlannedExpenseRequest,
  PlannedExpenseResponse,
  UpdatePlannedExpenseRequest,
  MarkAsBoughtRequest,
} from '@/types/expense'

export const expensesApi = {
  createPersonalExpense: (
    data: CreatePlannedExpenseRequest
  ): Promise<PlannedExpenseResponse> =>
    api.post('/expenses/personal', data),

  createGroupExpense: (
    groupId: string,
    data: CreatePlannedExpenseRequest
  ): Promise<PlannedExpenseResponse> =>
    api.post(`/groups/${groupId}/expenses`, data),

  getPersonalExpenses: (
    status?: string,
    page = 1,
    limit = 20
  ): Promise<{ expenses: PlannedExpenseResponse[]; total: number }> =>
    api.get('/expenses/personal', { params: { status, page, limit } }),

  getGroupExpenses: (
    groupId: string,
    status?: string,
    page = 1,
    limit = 20
  ): Promise<{ expenses: PlannedExpenseResponse[]; total: number }> =>
    api.get(`/groups/${groupId}/expenses`, { params: { status, page, limit } }),

  getExpense: (expenseId: string): Promise<PlannedExpenseResponse> =>
    api.get(`/expenses/${expenseId}`),

  updateExpense: (
    expenseId: string,
    data: UpdatePlannedExpenseRequest
  ): Promise<PlannedExpenseResponse> =>
    api.put(`/expenses/${expenseId}`, data),

  deleteExpense: (expenseId: string): Promise<void> =>
    api.delete(`/expenses/${expenseId}`),

  markAsBought: (
    expenseId: string,
    data: MarkAsBoughtRequest
  ): Promise<PlannedExpenseResponse> =>
    api.post(`/expenses/${expenseId}/buy`, data),

  markAsCancelled: (expenseId: string): Promise<void> =>
    api.post(`/expenses/${expenseId}/cancel`),

  getOverdueExpenses: (): Promise<PlannedExpenseResponse[]> =>
    api.get('/expenses/overdue'),
}