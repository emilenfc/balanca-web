import { api } from './client'
import {
  RegisterRequest,
  LoginRequest,
  AuthResponse,
  RefreshTokenRequest,
} from '@/types/auth'

export const authApi = {
  register: (data: RegisterRequest): Promise<AuthResponse> =>
    api.post('/auth/register', data),

  login: (data: LoginRequest): Promise<AuthResponse> =>
    api.post('/auth/login', data),

  refreshToken: (data: RefreshTokenRequest): Promise<AuthResponse> =>
    api.post('/auth/refresh', data),

  logout: (): Promise<void> => api.post('/auth/logout'),
}