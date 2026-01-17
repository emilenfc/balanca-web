"use client"

import { useState } from "react"
import { Bell, Check, X, Users } from "lucide-react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { EmptyState } from "@/components/shared/empty-state"
import { useGroups } from "@/lib/hooks/use-groups"
import { formatRelativeTime, getInitials } from "@/lib/utils"

export default function InvitationsPage() {
  const { invitations, acceptInvitation, rejectInvitation } = useGroups()
  const [processing, setProcessing] = useState<string | null>(null)

  const handleAccept = async (invitationId: string) => {
    setProcessing(invitationId)
    try {
      await acceptInvitation(invitationId)
    } finally {
      setProcessing(null)
    }
  }

  const handleReject = async (invitationId: string) => {
    setProcessing(invitationId)
    try {
      await rejectInvitation(invitationId)
    } finally {
      setProcessing(null)
    }
  }

  if (invitations.length === 0) {
    return (
      <div className="space-y-6">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Invitations</h1>
          <p className="text-muted-foreground">
            Manage your group invitations
          </p>
        </div>
        
        <EmptyState
          icon={Bell}
          title="No pending invitations"
          description="You don't have any pending group invitations at the moment."
        />
      </div>
    )
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">Invitations</h1>
        <p className="text-muted-foreground">
          You have {invitations.length} pending invitation{invitations.length !== 1 ? 's' : ''}
        </p>
      </div>

      <div className="grid gap-4">
        {invitations.map((invitation) => (
          <Card key={invitation.id}>
            <CardContent className="p-6">
              <div className="flex items-start justify-between">
                <div className="flex items-start gap-4">
                  <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-gradient-primary">
                    <Users className="h-6 w-6 text-white" />
                  </div>
                  <div>
                    <div className="flex items-center gap-2">
                      <h3 className="text-lg font-semibold">{invitation.group_name}</h3>
                      <Badge variant="outline" className="text-xs">
                        Invited as {invitation.role}
                      </Badge>
                    </div>
                    
                    <div className="mt-2 flex items-center gap-2 text-sm text-muted-foreground">
                      <Avatar className="h-5 w-5">
                        <AvatarFallback className="text-xs">
                          {getInitials(invitation.invited_by.first_name)}
                        </AvatarFallback>
                      </Avatar>
                      <span>
                        Invited by {invitation.invited_by.first_name} {invitation.invited_by.last_name}
                      </span>
                      <span>•</span>
                      <span>{formatRelativeTime(invitation.created_at)}</span>
                    </div>
                    
                    <p className="mt-2 text-sm">
                      You&apos;ve been invited to join this group. As a member, you&apos;ll be able to:
                    </p>
                    <ul className="mt-2 space-y-1 text-sm text-muted-foreground">
                      <li>• View group transactions and expenses</li>
                      <li>• Contribute to the group balance</li>
                      <li>• Record shared expenses</li>
                      {invitation.role === 'manager' && (
                        <li>• Invite other members (manager privilege)</li>
                      )}
                    </ul>
                  </div>
                </div>

                <div className="flex flex-col gap-2">
                  <Button
                    onClick={() => handleAccept(invitation.id)}
                    disabled={processing === invitation.id}
                    className="gap-2"
                  >
                    {processing === invitation.id ? (
                      "Processing..."
                    ) : (
                      <>
                        <Check className="h-4 w-4" />
                        Accept
                      </>
                    )}
                  </Button>
                  <Button
                    variant="outline"
                    onClick={() => handleReject(invitation.id)}
                    disabled={processing === invitation.id}
                    className="gap-2"
                  >
                    <X className="h-4 w-4" />
                    Decline
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      <Card>
        <CardHeader>
          <CardTitle>About Group Membership</CardTitle>
          <CardDescription>
            What it means to join a group
          </CardDescription>
        </CardHeader>
        <CardContent className="grid gap-4 md:grid-cols-2">
          <div className="space-y-2">
            <div className="font-medium">Transparency</div>
            <p className="text-sm text-muted-foreground">
              All group transactions are visible to members. Every action is logged for accountability.
            </p>
          </div>
          <div className="space-y-2">
            <div className="font-medium">Contributions</div>
            <p className="text-sm text-muted-foreground">
              You can transfer money from your personal account to the group balance when needed.
            </p>
          </div>
          <div className="space-y-2">
            <div className="font-medium">Expense Tracking</div>
            <p className="text-sm text-muted-foreground">
              Record shared expenses and see who paid for what. The system automatically updates balances.
            </p>
          </div>
          <div className="space-y-2">
            <div className="font-medium">Reporting</div>
            <p className="text-sm text-muted-foreground">
              Access detailed reports showing contributions, expenses, and member activity.
            </p>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}