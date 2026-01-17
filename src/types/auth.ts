import { UserResponse } from "./user"

export interface RegisterRequest {
  phone_number: string
  email: string
  first_name: string
  last_name: string
  password: string
}

export interface LoginRequest {
  phone_number: string
  password: string
}

export interface AuthResponse {
  access_token: string
  refresh_token: string
  user: UserResponse
}

export interface RefreshTokenRequest {
  refresh_token: string
}

export interface AuthState {
  user: UserResponse | null
  accessToken: string | null
  refreshToken: string | null  // This is the token string
  isAuthenticated: boolean
  isLoading: boolean
}

export interface AuthContextType extends AuthState {
  login: (credentials: LoginRequest) => Promise<void>
  register: (data: RegisterRequest) => Promise<void>
  logout: () => Promise<void>
  refresh: () => Promise<void>  // Renamed from refreshToken to refresh
  updateUser: (user: Partial<UserResponse>) => void
}