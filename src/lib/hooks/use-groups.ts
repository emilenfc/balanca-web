"use client"

import { useState, useEffect } from "react"
import { groupsApi } from "@/lib/api/groups"
import { GroupResponse, GroupInvitationResponse } from "@/types/group"
import { useToast } from "./use-toast"

export function useGroups() {
  const [groups, setGroups] = useState<GroupResponse[]>([])
  const [invitations, setInvitations] = useState<GroupInvitationResponse[]>([])
  const [isLoading, setIsLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)
  const { toast } = useToast()

  const fetchGroups = async () => {
    try {
      setIsLoading(true)
      const data = await groupsApi.getGroups()
      setGroups(data)
      setError(null)
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to fetch groups")
      toast({
        title: "Error",
        description: "Failed to load groups",
        variant: "destructive",
      })
    } finally {
      setIsLoading(false)
    }
  }

  const fetchInvitations = async () => {
    try {
      const data = await groupsApi.getPendingInvitations()
      setInvitations(data)
    } catch (err) {
      console.error("Failed to fetch invitations:", err)
    }
  }

  const createGroup = async (name: string, description?: string) => {
    try {
      const newGroup = await groupsApi.createGroup({ name, description })
      setGroups(prev => [newGroup, ...prev])
      toast({
        title: "Group created",
        description: `${name} has been created successfully`,
        variant: "success",
      })
      return newGroup
    } catch (err) {
      toast({
        title: "Error",
        description: err instanceof Error ? err.message : "Failed to create group",
        variant: "destructive",
      })
      throw err
    }
  }

  const acceptInvitation = async (invitationId: string) => {
    try {
      await groupsApi.acceptInvitation(invitationId)
      setInvitations(prev => prev.filter(inv => inv.id !== invitationId))
      await fetchGroups() // Refresh groups list
      toast({
        title: "Invitation accepted",
        description: "You have joined the group",
        variant: "success",
      })
    } catch (err) {
      toast({
        title: "Error",
        description: "Failed to accept invitation",
        variant: "destructive",
      })
    }
  }

  const rejectInvitation = async (invitationId: string) => {
    try {
      await groupsApi.rejectInvitation(invitationId)
      setInvitations(prev => prev.filter(inv => inv.id !== invitationId))
      toast({
        title: "Invitation declined",
        variant: "success",
      })
    } catch (err) {
      toast({
        title: "Error",
        description: "Failed to decline invitation",
        variant: "destructive",
      })
    }
  }

  const leaveGroup = async (groupId: string) => {
    try {
      await groupsApi.leaveGroup(groupId)
      setGroups(prev => prev.filter(group => group.id !== groupId))
      toast({
        title: "Group left",
        description: "You have left the group",
        variant: "success",
      })
    } catch (err) {
      toast({
        title: "Error",
        description: "Failed to leave group",
        variant: "destructive",
      })
    }
  }

  const deleteGroup = async (groupId: string) => {
    try {
      await groupsApi.deleteGroup(groupId)
      setGroups(prev => prev.filter(group => group.id !== groupId))
      toast({
        title: "Group deleted",
        variant: "success",
      })
    } catch (err) {
      toast({
        title: "Error",
        description: "Failed to delete group",
        variant: "destructive",
      })
    }
  }

  useEffect(() => {
    fetchGroups()
    fetchInvitations()
  }, [])

  return {
    groups,
    invitations,
    isLoading,
    error,
    fetchGroups,
    fetchInvitations,
    createGroup,
    acceptInvitation,
    rejectInvitation,
    leaveGroup,
    deleteGroup,
    refresh: () => {
      fetchGroups()
      fetchInvitations()
    },
  }
}