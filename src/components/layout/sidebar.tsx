"use client"

import { useState } from "react"
import Link from "next/link"
import { usePathname } from "next/navigation"
import {
  BarChart3,
  Home,
  Users,
  Wallet,
  Calendar,
  Bell,
  Settings,
  FileText,
  PlusCircle,
  ChevronRight,
  CreditCard,
  TrendingUp,
  PieChart,
} from "lucide-react"
import { cn } from "@/lib/utils"
import { Button } from "@/components/ui/button"
import { ScrollArea } from "@/components/ui/scroll-area"
import { Badge } from "@/components/ui/badge"
import { useGroups } from "@/lib/hooks/use-groups"

interface NavItem {
  title: string
  href: string
  icon: React.ComponentType<{ className?: string }>
  badge?: number
}

export function Sidebar() {
  const pathname = usePathname()
  const { groups, invitations } = useGroups()
  const [expandedGroups, setExpandedGroups] = useState<string[]>([])

  const mainNavItems: NavItem[] = [
    {
      title: "Dashboard",
      href: "/dashboard",
      icon: Home,
    },
    {
      title: "Personal",
      href: "/dashboard/personal",
      icon: Wallet,
    },
    {
      title: "Groups",
      href: "/dashboard/groups",
      icon: Users,
      badge: invitations.length,
    },
    {
      title: "Reports",
      href: "/dashboard/reports",
      icon: BarChart3,
    },
    {
      title: "Planner",
      href: "/dashboard/planner",
      icon: Calendar,
    },
    {
      title: "Notifications",
      href: "/dashboard/notifications",
      icon: Bell,
      badge: 3, // Mock data
    },
    {
      title: "Settings",
      href: "/dashboard/settings",
      icon: Settings,
    },
  ]

  const toggleGroup = (groupId: string) => {
    setExpandedGroups((prev) =>
      prev.includes(groupId)
        ? prev.filter((id) => id !== groupId)
        : [...prev, groupId]
    )
  }

  return (
    <div className="hidden h-screen w-64 flex-col border-r bg-background md:flex">
      <div className="p-6">
        <div className="flex items-center gap-2">
          <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-gradient-primary">
            <Wallet className="h-6 w-6 text-white" />
          </div>
          <div>
            <h1 className="text-lg font-bold tracking-tight">BALANCA</h1>
            <p className="text-xs text-muted-foreground">Financial Clarity</p>
          </div>
        </div>
      </div>

      <ScrollArea className="flex-1 px-3">
        <nav className="space-y-1">
          {mainNavItems.map((item) => {
            const isActive = pathname === item.href
            return (
              <Link
                key={item.href}
                href={item.href}
                className={cn(
                  "flex items-center gap-3 rounded-lg px-3 py-2 text-sm font-medium transition-colors",
                  isActive
                    ? "bg-primary/10 text-primary"
                    : "text-muted-foreground hover:bg-accent hover:text-foreground"
                )}
              >
                <item.icon className="h-4 w-4" />
                {item.title}
                {item.badge && (
                  <Badge
                    variant="destructive"
                    className="ml-auto h-5 w-5 rounded-full p-0 text-xs"
                  >
                    {item.badge}
                  </Badge>
                )}
              </Link>
            )
          })}
        </nav>

        <div className="mt-6 px-3">
          <div className="mb-2 flex items-center justify-between">
            <h3 className="text-xs font-semibold uppercase text-muted-foreground">
              My Groups
            </h3>
            <Button
              variant="ghost"
              size="icon"
              className="h-6 w-6"
              asChild
            >
              <Link href="/dashboard/groups/create">
                <PlusCircle className="h-4 w-4" />
              </Link>
            </Button>
          </div>
          <div className="space-y-1">
            {groups.map((group) => {
              const isExpanded = expandedGroups.includes(group.id)
              const isActive = pathname.includes(`/groups/${group.id}`)
              
              return (
                <div key={group.id} className="space-y-1">
                  <button
                    onClick={() => toggleGroup(group.id)}
                    className={cn(
                      "flex w-full items-center gap-2 rounded-lg px-3 py-2 text-sm font-medium transition-colors",
                      isActive
                        ? "bg-primary/10 text-primary"
                        : "text-muted-foreground hover:bg-accent hover:text-foreground"
                    )}
                  >
                    <div className="flex-1 text-left">{group.name}</div>
                    <ChevronRight
                      className={cn(
                        "h-4 w-4 transition-transform",
                        isExpanded && "rotate-90"
                      )}
                    />
                  </button>
                  
                  {isExpanded && (
                    <div className="ml-4 space-y-1 border-l pl-3">
                      <Link
                        href={`/dashboard/groups/${group.id}`}
                        className={cn(
                          "flex items-center gap-2 rounded-lg px-3 py-1.5 text-xs font-medium transition-colors",
                          pathname === `/dashboard/groups/${group.id}`
                            ? "text-primary"
                            : "text-muted-foreground hover:text-foreground"
                        )}
                      >
                        <Home className="h-3 w-3" />
                        Overview
                      </Link>
                      <Link
                        href={`/dashboard/groups/${group.id}/transactions`}
                        className={cn(
                          "flex items-center gap-2 rounded-lg px-3 py-1.5 text-xs font-medium transition-colors",
                          pathname === `/dashboard/groups/${group.id}/transactions`
                            ? "text-primary"
                            : "text-muted-foreground hover:text-foreground"
                        )}
                      >
                        <CreditCard className="h-3 w-3" />
                        Transactions
                      </Link>
                      <Link
                        href={`/dashboard/groups/${group.id}/expenses`}
                        className={cn(
                          "flex items-center gap-2 rounded-lg px-3 py-1.5 text-xs font-medium transition-colors",
                          pathname === `/dashboard/groups/${group.id}/expenses`
                            ? "text-primary"
                            : "text-muted-foreground hover:text-foreground"
                        )}
                      >
                        <FileText className="h-3 w-3" />
                        Expenses
                      </Link>
                      <Link
                        href={`/dashboard/groups/${group.id}/reports`}
                        className={cn(
                          "flex items-center gap-2 rounded-lg px-3 py-1.5 text-xs font-medium transition-colors",
                          pathname === `/dashboard/groups/${group.id}/reports`
                            ? "text-primary"
                            : "text-muted-foreground hover:text-foreground"
                        )}
                      >
                        <PieChart className="h-3 w-3" />
                        Reports
                      </Link>
                    </div>
                  )}
                </div>
              )
            })}
            
            {groups.length === 0 && (
              <div className="rounded-lg border border-dashed p-3 text-center">
                <p className="text-xs text-muted-foreground">
                  No groups yet
                </p>
                <Button
                  variant="ghost"
                  size="sm"
                  className="mt-2 h-7 text-xs"
                  asChild
                >
                  <Link href="/dashboard/groups/create">
                    <PlusCircle className="mr-1 h-3 w-3" />
                    Create Group
                  </Link>
                </Button>
              </div>
            )}
          </div>
        </div>

        <div className="mt-6 px-3">
          <div className="mb-2">
            <h3 className="text-xs font-semibold uppercase text-muted-foreground">
              Quick Stats
            </h3>
          </div>
          <div className="space-y-2">
            <div className="rounded-lg border p-3">
              <div className="flex items-center justify-between">
                <div className="text-xs text-muted-foreground">
                  This Month
                </div>
                <TrendingUp className="h-4 w-4 text-green-600" />
              </div>
              <div className="mt-1 text-lg font-bold">+$1,234</div>
              <div className="text-xs text-muted-foreground">
                Net income
              </div>
            </div>
          </div>
        </div>
      </ScrollArea>

      <div className="border-t p-4">
        <div className="flex items-center gap-3">
          <div className="h-9 w-9 rounded-full bg-gradient-primary" />
          <div className="flex-1">
            <div className="text-sm font-medium">
              Personal Account
            </div>
            <div className="text-xs text-muted-foreground">
              Self Management
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}