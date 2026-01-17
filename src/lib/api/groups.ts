import { api } from './client'
import {
  CreateGroupRequest,
  GroupResponse,
  InviteMemberRequest,
  UpdateMemberRoleRequest,
  GroupInvitationResponse,
  TransferToGroupRequest,
} from '@/types/group'

export const groupsApi = {
  createGroup: (data: CreateGroupRequest): Promise<GroupResponse> =>
    api.post('/groups', data),

  getGroups: (): Promise<GroupResponse[]> => api.get('/groups'),

  getGroup: (groupId: string): Promise<GroupResponse> =>
    api.get(`/groups/${groupId}`),

  inviteMember: (groupId: string, data: InviteMemberRequest): Promise<void> =>
    api.post(`/groups/${groupId}/invite`, data),

  acceptInvitation: (invitationId: string): Promise<void> =>
    api.post(`/invitations/${invitationId}/accept`),

  rejectInvitation: (invitationId: string): Promise<void> =>
    api.post(`/invitations/${invitationId}/reject`),

  updateMemberRole: (
    groupId: string,
    data: UpdateMemberRoleRequest
  ): Promise<void> => api.put(`/groups/${groupId}/members/role`, data),

  removeMember: (groupId: string, userId: string): Promise<void> =>
    api.delete(`/groups/${groupId}/members/${userId}`),

  getPendingInvitations: (): Promise<GroupInvitationResponse[]> =>
    api.get('/invitations/pending'),

  leaveGroup: (groupId: string): Promise<void> =>
    api.post(`/groups/${groupId}/leave`),

  deleteGroup: (groupId: string): Promise<void> =>
    api.delete(`/groups/${groupId}`),

  transferToGroup: (data: TransferToGroupRequest): Promise<any> =>
    api.post('/transactions/transfer', data),
}