"use client"

import { Users, MoreVertical } from "lucide-react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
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
import { cn, formatCurrency, getInitials } from "@/lib/utils"
import { GroupResponse } from "@/types/group"

interface GroupCardProps {
  group: GroupResponse
  isManager?: boolean
  onView?: () => void
  onManage?: () => void
}

export function GroupCard({
  group,
  isManager = false,
  onView,
  onManage,
}: GroupCardProps) {
  const activeMembers = group.members.filter(m => m.status === 'active')
  const managers = activeMembers.filter(m => m.role === 'manager')

  return (
    <Card className="hover:shadow-lg transition-shadow">
      <CardHeader className="pb-3">
        <div className="flex items-start justify-between">
          <div className="flex items-center gap-3">
            <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-gradient-primary">
              <Users className="h-6 w-6 text-white" />
            </div>
            <div>
              <CardTitle className="text-lg">{group.name}</CardTitle>
              <p className="text-sm text-muted-foreground">
                Created {new Date(group.created_at).toLocaleDateString()}
              </p>
            </div>
          </div>
          
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="ghost" size="icon">
                <MoreVertical className="h-4 w-4" />
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end">
              <DropdownMenuItem onClick={onView}>View Details</DropdownMenuItem>
              <DropdownMenuItem>View Transactions</DropdownMenuItem>
              <DropdownMenuItem>View Expenses</DropdownMenuItem>
              {isManager && (
                <DropdownMenuItem onClick={onManage}>Manage Group</DropdownMenuItem>
              )}
            </DropdownMenuContent>
          </DropdownMenu>
        </div>
      </CardHeader>
      
      <CardContent>
        {group.description && (
          <p className="mb-4 text-sm text-muted-foreground">{group.description}</p>
        )}
        
        <div className="mb-4">
          <div className="flex items-center justify-between">
            <span className="text-sm font-medium">Group Balance</span>
            <CurrencyDisplay
              amount={group.balance}
              className="text-xl font-bold"
              showColor
            />
          </div>
        </div>
        
        <div className="flex items-center justify-between">
          <div>
            <div className="flex items-center gap-2">
              <div className="flex -space-x-2">
                {activeMembers.slice(0, 3).map((member) => (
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
                {activeMembers.length} members
              </span>
            </div>
            <div className="mt-1 text-xs text-muted-foreground">
              {managers.length} managers
            </div>
          </div>
          
          <div className="flex items-center gap-2">
            {isManager && (
              <Badge variant="secondary" className="text-xs">
                Manager
              </Badge>
            )}
            <Button size="sm" onClick={onView}>
              View
            </Button>
          </div>
        </div>
      </CardContent>
    </Card>
  )
}