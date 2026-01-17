"use client"

import { useState } from "react"
import { Crown, MoreVertical, UserX, UserCheck } from "lucide-react"
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog"
import { CurrencyDisplay } from "@/components/shared/currency-display"
import { cn, formatCurrency, getInitials } from "@/lib/utils"
import { MemberResponse } from "@/types/group"

interface MemberListProps {
  members: MemberResponse[]
  currentUserRole?: "member" | "manager"
  onRoleChange?: (userId: string, newRole: "member" | "manager") => void
  onRemoveMember?: (userId: string) => void
}

export function MemberList({
  members,
  currentUserRole = "member",
  onRoleChange,
  onRemoveMember,
}: MemberListProps) {
  const [showRemoveDialog, setShowRemoveDialog] = useState(false)
  const [selectedMember, setSelectedMember] = useState<string | null>(null)
  const [showRoleDialog, setShowRoleDialog] = useState(false)
  const [roleChangeData, setRoleChangeData] = useState<{
    userId: string
    currentRole: string
    newRole: string
  } | null>(null)

  const activeMembers = members.filter(m => m.status === 'active')
  const pendingMembers = members.filter(m => m.status === 'pending')

  const handleRoleChange = (userId: string, currentRole: string) => {
    const newRole = currentRole === 'member' ? 'manager' : 'member'
    setRoleChangeData({ userId, currentRole, newRole })
    setShowRoleDialog(true)
  }

  const confirmRoleChange = () => {
    if (roleChangeData && onRoleChange) {
      onRoleChange(roleChangeData.userId, roleChangeData.newRole as "member" | "manager")
    }
    setShowRoleDialog(false)
    setRoleChangeData(null)
  }

  const handleRemoveClick = (userId: string) => {
    setSelectedMember(userId)
    setShowRemoveDialog(true)
  }

  const confirmRemove = () => {
    if (selectedMember && onRemoveMember) {
      onRemoveMember(selectedMember)
    }
    setShowRemoveDialog(false)
    setSelectedMember(null)
  }

  const getMemberStats = (memberId: string) => {
    // Mock data - in real app, fetch from API
    return {
      contributions: 250000, // $2,500.00
      expenses: -120000, // -$1,200.00
      net: 130000, // $1,300.00
    }
  }

  return (
    <>
      <Card>
        <CardHeader>
          <CardTitle>Members</CardTitle>
          <CardDescription>
            {activeMembers.length} active members • {pendingMembers.length} pending
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {activeMembers.map((member) => {
              const stats = getMemberStats(member.user_id)
              const isCurrentUser = member.user_id === "current-user"
              
              return (
                <div
                  key={member.id}
                  className="flex items-center justify-between rounded-lg border p-4"
                >
                  <div className="flex items-center gap-4">
                    <Avatar>
                      <AvatarFallback>
                        {getInitials(member.user.first_name)}
                      </AvatarFallback>
                    </Avatar>
                    <div>
                      <div className="flex items-center gap-2">
                        <h4 className="font-semibold">
                          {member.user.first_name} {member.user.last_name}
                          {isCurrentUser && " (You)"}
                        </h4>
                        <Badge
                          variant={member.role === 'manager' ? 'default' : 'outline'}
                          className={cn(
                            "text-xs",
                            member.role === 'manager' && "bg-amber-100 text-amber-800"
                          )}
                        >
                          {member.role === 'manager' ? (
                            <Crown className="mr-1 h-3 w-3" />
                          ) : null}
                          {member.role}
                        </Badge>
                      </div>
                      <p className="text-sm text-muted-foreground">
                        {member.user.email}
                      </p>
                      <div className="mt-1 flex items-center gap-4 text-xs">
                        <span className="text-green-600">
                          +<CurrencyDisplay amount={stats.contributions} showSign={false} />
                        </span>
                        <span className="text-red-600">
                          <CurrencyDisplay amount={stats.expenses} />
                        </span>
                        <span className="font-medium">
                          Net: <CurrencyDisplay amount={stats.net} showSign={false} />
                        </span>
                      </div>
                    </div>
                  </div>
                  
                  {currentUserRole === 'manager' && !isCurrentUser && (
                    <DropdownMenu>
                      <DropdownMenuTrigger asChild>
                        <Button variant="ghost" size="icon">
                          <MoreVertical className="h-4 w-4" />
                        </Button>
                      </DropdownMenuTrigger>
                      <DropdownMenuContent align="end">
                        <DropdownMenuItem
                          onClick={() => handleRoleChange(member.user_id, member.role)}
                        >
                          {member.role === 'manager' ? (
                            <>
                              <UserCheck className="mr-2 h-4 w-4" />
                              Demote to Member
                            </>
                          ) : (
                            <>
                              <Crown className="mr-2 h-4 w-4" />
                              Promote to Manager
                            </>
                          )}
                        </DropdownMenuItem>
                        <DropdownMenuSeparator />
                        <DropdownMenuItem
                          className="text-destructive"
                          onClick={() => handleRemoveClick(member.user_id)}
                        >
                          <UserX className="mr-2 h-4 w-4" />
                          Remove from Group
                        </DropdownMenuItem>
                      </DropdownMenuContent>
                    </DropdownMenu>
                  )}
                </div>
              )
            })}
            
            {pendingMembers.length > 0 && (
              <div className="mt-6">
                <h4 className="mb-3 text-sm font-medium text-muted-foreground">
                  Pending Invitations
                </h4>
                <div className="space-y-3">
                  {pendingMembers.map((member) => (
                    <div
                      key={member.id}
                      className="flex items-center justify-between rounded-lg border border-dashed p-3"
                    >
                      <div className="flex items-center gap-3">
                        <Avatar>
                          <AvatarFallback>
                            {getInitials(member.user.first_name)}
                          </AvatarFallback>
                        </Avatar>
                        <div>
                          <div className="font-medium">
                            {member.user.first_name} {member.user.last_name}
                          </div>
                          <div className="text-xs text-muted-foreground">
                            Invited as {member.role}
                          </div>
                        </div>
                      </div>
                      <Badge variant="outline" className="text-xs">
                        Pending
                      </Badge>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        </CardContent>
      </Card>

      <Dialog open={showRemoveDialog} onOpenChange={setShowRemoveDialog}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Remove Member</DialogTitle>
            <DialogDescription>
              Are you sure you want to remove this member from the group?
              They will lose access to all group data.
            </DialogDescription>
          </DialogHeader>
          <DialogFooter>
            <Button
              variant="outline"
              onClick={() => setShowRemoveDialog(false)}
            >
              Cancel
            </Button>
            <Button
              variant="destructive"
              onClick={confirmRemove}
            >
              Remove Member
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      <Dialog open={showRoleDialog} onOpenChange={setShowRoleDialog}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>
              {roleChangeData?.newRole === 'manager' ? 'Promote to Manager' : 'Demote to Member'}
            </DialogTitle>
            <DialogDescription>
              {roleChangeData?.newRole === 'manager'
                ? 'Managers can invite members, change roles, and delete sensitive data. Are you sure you want to promote this member?'
                : 'This member will lose manager privileges. Are you sure you want to demote them?'}
            </DialogDescription>
          </DialogHeader>
          <DialogFooter>
            <Button
              variant="outline"
              onClick={() => setShowRoleDialog(false)}
            >
              Cancel
            </Button>
            <Button onClick={confirmRoleChange}>
              Confirm
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </>
  )
}