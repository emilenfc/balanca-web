"use client"

import { useState } from "react"
import { Users, MoreVertical, Plus } from "lucide-react"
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
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { CurrencyDisplay } from "@/components/shared/currency-display"
import { cn, getInitials } from "@/lib/utils"
import { useGroups } from "@/lib/hooks/use-groups"

export function GroupList() {
  const { groups, isLoading } = useGroups()

  if (isLoading) {
    return (
      <Card>
        <CardHeader>
          <CardTitle>My Groups</CardTitle>
          <CardDescription>Loading groups...</CardDescription>
        </CardHeader>
      </Card>
    )
  }

  if (groups.length === 0) {
    return (
      <Card>
        <CardHeader>
          <CardTitle>My Groups</CardTitle>
          <CardDescription>
            You haven&apos;t joined any groups yet
          </CardDescription>
        </CardHeader>
        <CardContent>
          <Button className="w-full" asChild>
            <a href="/dashboard/groups/create">
              <Plus className="mr-2 h-4 w-4" />
              Create Your First Group
            </a>
          </Button>
        </CardContent>
      </Card>
    )
  }

  return (
    <Card>
      <CardHeader>
        <div className="flex items-center justify-between">
          <div>
            <CardTitle>My Groups</CardTitle>
            <CardDescription>
              Groups you manage or participate in
            </CardDescription>
          </div>
          <Button variant="outline" size="sm" asChild>
            <a href="/dashboard/groups/create">
              <Plus className="mr-2 h-4 w-4" />
              New Group
            </a>
          </Button>
        </div>
      </CardHeader>
      <CardContent className="space-y-4">
        {groups.map((group) => {
          const isManager = group.members.some(
            (m) => m.user_id === "current-user" && m.role === "manager"
          )
          
          return (
            <div
              key={group.id}
              className="flex items-center justify-between rounded-lg border p-4"
            >
              <div className="flex items-center gap-4">
                <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-gradient-primary">
                  <Users className="h-6 w-6 text-white" />
                </div>
                <div>
                  <div className="flex items-center gap-2">
                    <h4 className="font-semibold">{group.name}</h4>
                    {isManager && (
                      <Badge variant="secondary" className="text-xs">
                        Manager
                      </Badge>
                    )}
                  </div>
                  <p className="text-sm text-muted-foreground">
                    {group.description || "No description"}
                  </p>
                  <div className="mt-1 flex items-center gap-2">
                    <div className="flex -space-x-2">
                      {group.members.slice(0, 3).map((member) => (
                        <Avatar
                          key={member.id}
                          className="h-6 w-6 border-2 border-background"
                        >
                          <AvatarFallback className="text-xs">
                            {getInitials(member.user.first_name)}
                          </AvatarFallback>
                        </Avatar>
                      ))}
                    </div>
                    <span className="text-xs text-muted-foreground">
                      {group.members.length} members
                    </span>
                  </div>
                </div>
              </div>
              
              <div className="flex items-center gap-4">
                <div className="text-right">
                  <div className="text-sm text-muted-foreground">Balance</div>
                  <div className="text-lg font-bold">
                    <CurrencyDisplay amount={group.balance} />
                  </div>
                </div>
                <DropdownMenu>
                  <DropdownMenuTrigger asChild>
                    <Button variant="ghost" size="icon">
                      <MoreVertical className="h-4 w-4" />
                    </Button>
                  </DropdownMenuTrigger>
                  <DropdownMenuContent align="end">
                    <DropdownMenuItem asChild>
                      <a href={`/dashboard/groups/${group.id}`}>View</a>
                    </DropdownMenuItem>
                    <DropdownMenuItem asChild>
                      <a href={`/dashboard/groups/${group.id}/transactions`}>
                        Transactions
                      </a>
                    </DropdownMenuItem>
                    <DropdownMenuItem asChild>
                      <a href={`/dashboard/groups/${group.id}/expenses`}>
                        Expenses
                      </a>
                    </DropdownMenuItem>
                    {isManager && (
                      <DropdownMenuItem asChild>
                        <a href={`/dashboard/groups/${group.id}/settings`}>
                          Manage
                        </a>
                      </DropdownMenuItem>
                    )}
                  </DropdownMenuContent>
                </DropdownMenu>
              </div>
            </div>
          )
        })}
      </CardContent>
    </Card>
  )
}