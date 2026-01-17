"use client"

import { useState } from "react"
import { Plus, Search } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { GroupCard } from "@/components/groups/group-card"
import { EmptyState } from "@/components/shared/empty-state"
import { Users, Bell } from "lucide-react"
import { useGroups } from "@/lib/hooks/use-groups"
import Link from "next/link"

export default function GroupsPage() {
  const { groups, invitations } = useGroups()
  const [search, setSearch] = useState("")

  const filteredGroups = groups.filter(group =>
    group.name.toLowerCase().includes(search.toLowerCase()) ||
    group.description?.toLowerCase().includes(search.toLowerCase())
  )

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Groups</h1>
          <p className="text-muted-foreground">
            Manage your groups and collaborate with others
          </p>
        </div>
        <Button asChild>
          <Link href="/dashboard/groups/create">
            <Plus className="mr-2 h-4 w-4" />
            Create Group
          </Link>
        </Button>
      </div>

      {invitations.length > 0 && (
        <div className="rounded-lg border border-amber-200 bg-amber-50 p-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <Bell className="h-5 w-5 text-amber-600" />
              <div>
                <h3 className="font-semibold">Pending Invitations</h3>
                <p className="text-sm text-amber-700">
                  You have {invitations.length} group invitation{invitations.length !== 1 ? 's' : ''}
                </p>
              </div>
            </div>
            <Button variant="outline" size="sm" asChild>
              <Link href="/dashboard/invitations">View Invitations</Link>
            </Button>
          </div>
        </div>
      )}

      <div className="relative">
        <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
        <Input
          placeholder="Search groups..."
          className="pl-9"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
      </div>

      {filteredGroups.length === 0 ? (
        <EmptyState
          icon={Users}
          title="No groups found"
          description={search ? "No groups match your search. Try a different term." : "You haven't joined any groups yet."}
          action={
            search
              ? { label: "Clear search", onClick: () => setSearch("") }
              : { label: "Create your first group", onClick: () => {} }
          }
        />
      ) : (
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {filteredGroups.map((group) => (
            <Link key={group.id} href={`/dashboard/groups/${group.id}`}>
              <GroupCard group={group} />
            </Link>
          ))}
        </div>
      )}

      <div className="rounded-lg border p-6">
        <h3 className="mb-4 text-lg font-semibold">How Groups Work</h3>
        <div className="grid gap-4 md:grid-cols-3">
          <div className="space-y-2">
            <div className="text-sm font-medium">Shared Budget</div>
            <p className="text-sm text-muted-foreground">
              Track shared expenses and contributions with group members
            </p>
          </div>
          <div className="space-y-2">
            <div className="text-sm font-medium">Transparent Accounting</div>
            <p className="text-sm text-muted-foreground">
              Every transaction is visible to all group members with audit logs
            </p>
          </div>
          <div className="space-y-2">
            <div className="text-sm font-medium">Role Management</div>
            <p className="text-sm text-muted-foreground">
              Managers can invite members and manage group settings
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}