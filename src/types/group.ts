import { UserResponse } from "./user"

export interface CreateGroupRequest {
  name: string
  description?: string
}

export interface GroupResponse {
  id: string
  name: string
  description?: string
  balance: number
  created_by: string
  is_active: boolean
  created_at: string
  members: MemberResponse[]
}

export interface MemberResponse {
  id: string
  user_id: string
  group_id: string
  role: 'member' | 'manager'
  status: 'pending' | 'active' | 'rejected' | 'left'
  joined_at: string
  user: UserResponse
}

export interface InviteMemberRequest {
  phone_number: string
  role: 'member' | 'manager'
}

export interface UpdateMemberRoleRequest {
  user_id: string
  role: 'member' | 'manager'
}

export interface GroupInvitationResponse {
  id: string
  group_id: string
  group_name: string
  invited_by: UserResponse
  role: string
  status: string
  created_at: string
}

export interface TransferToGroupRequest {
  group_id: string
  amount: number
  description?: string
}