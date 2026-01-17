export interface UserResponse {
  id: string
  phone_number: string
  email: string
  first_name: string
  last_name: string
  balance: number
  is_active: boolean
  created_at: string
}

export interface UpdateUserRequest {
  email?: string
  first_name?: string
  last_name?: string
}

export interface ChangePasswordRequest {
  old_password: string
  new_password: string
}

export interface UserSearchResponse {
  id: string
  phone_number: string
  email: string
  first_name: string
  last_name: string
}