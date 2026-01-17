import { api } from './client'
import {
  UserResponse,
  UpdateUserRequest,
  ChangePasswordRequest,
  UserSearchResponse,
} from '@/types/user'

export const usersApi = {
  getProfile: (): Promise<UserResponse> => api.get('/users/profile'),

  updateProfile: (data: UpdateUserRequest): Promise<UserResponse> =>
    api.put('/users/profile', data),

  changePassword: (data: ChangePasswordRequest): Promise<void> =>
    api.put('/users/password', data),

  searchUsers: (phone: string): Promise<UserSearchResponse[]> =>
    api.get('/users/search', { params: { phone } }),

  getUserGroups: (): Promise<any[]> => api.get('/users/groups'),
}