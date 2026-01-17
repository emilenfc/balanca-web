import { api } from './client'
import {
  CreateTransactionRequest,
  TransactionResponse,
  PayGroupExpenseRequest,
} from '@/types/transaction'

export const transactionsApi = {
  createPersonalTransaction: (
    data: CreateTransactionRequest
  ): Promise<TransactionResponse> =>
    api.post('/transactions/personal', data),

  createGroupTransaction: (
    groupId: string,
    data: CreateTransactionRequest
  ): Promise<TransactionResponse> =>
    api.post(`/groups/${groupId}/transactions`, data),

  getPersonalTransactions: (
    page = 1,
    limit = 20
  ): Promise<{ transactions: TransactionResponse[]; total: number }> =>
    api.get('/transactions/personal', { params: { page, limit } }),

  getGroupTransactions: (
    groupId: string,
    page = 1,
    limit = 20
  ): Promise<{ transactions: TransactionResponse[]; total: number }> =>
    api.get(`/groups/${groupId}/transactions`, { params: { page, limit } }),

  getTransaction: (transactionId: string): Promise<TransactionResponse> =>
    api.get(`/transactions/${transactionId}`),

  payGroupExpense: (
    groupId: string,
    data: PayGroupExpenseRequest
  ): Promise<TransactionResponse> =>
    api.post(`/groups/${groupId}/expenses/pay`, data),
}