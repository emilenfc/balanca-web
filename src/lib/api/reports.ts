import { api } from './client'
import {
  DateRangeRequest,
  MonthlyReportRequest,
  MonthlyReportResponse,
  GroupReportResponse,
  CategorySummary,
  SourceSummary,
} from '@/types/report'

export const reportsApi = {
  getPersonalMonthlyReport: (
    year: number,
    month: number
  ): Promise<MonthlyReportResponse> =>
    api.get('/reports/personal/monthly', { params: { year, month } }),

  getPersonalDateRangeReport: (
    data: DateRangeRequest
  ): Promise<MonthlyReportResponse> =>
    api.post('/reports/personal/range', data),

  getGroupMonthlyReport: (
    groupId: string,
    year: number,
    month: number
  ): Promise<GroupReportResponse> =>
    api.get(`/groups/${groupId}/reports/monthly`, { params: { year, month } }),

  getGroupDateRangeReport: (
    groupId: string,
    data: DateRangeRequest
  ): Promise<GroupReportResponse> =>
    api.post(`/groups/${groupId}/reports/range`, data),

  getCategoryBreakdown: (data: DateRangeRequest): Promise<CategorySummary[]> =>
    api.post('/reports/categories', data),

  getSourceBreakdown: (data: DateRangeRequest): Promise<SourceSummary[]> =>
    api.post('/reports/sources', data),
}