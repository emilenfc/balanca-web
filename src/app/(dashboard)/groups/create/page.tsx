"use client"

import { useState } from "react"
import { useRouter } from "next/navigation"
import { useForm } from "react-hook-form"
import { zodResolver } from "@hookform/resolvers/zod"
import * as z from "zod"
import { ArrowLeft, Loader2 } from "lucide-react"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { useGroups } from "@/lib/hooks/use-groups"
import { useToast } from "@/lib/hooks/use-toast"

const groupSchema = z.object({
  name: z.string().min(3, "Group name must be at least 3 characters"),
  description: z.string().optional(),
})

type GroupFormData = z.infer<typeof groupSchema>

export default function CreateGroupPage() {
  const router = useRouter()
  const { createGroup } = useGroups()
  const { toast } = useToast()
  const [isLoading, setIsLoading] = useState(false)

  const form = useForm<GroupFormData>({
    resolver: zodResolver(groupSchema),
    defaultValues: {
      name: "",
      description: "",
    },
  })

  async function onSubmit(data: GroupFormData) {
    try {
      setIsLoading(true)
      const newGroup = await createGroup(data.name, data.description)
      router.push(`/dashboard/groups/${newGroup.id}`)
    } catch (error) {
      // Error is handled in the hook
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center gap-2">
        <Button variant="ghost" size="icon" asChild>
          <Link href="/dashboard/groups">
            <ArrowLeft className="h-4 w-4" />
          </Link>
        </Button>
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Create New Group</h1>
          <p className="text-muted-foreground">
            Start a new group for shared financial management
          </p>
        </div>
      </div>

      <div className="grid gap-6 lg:grid-cols-3">
        <div className="lg:col-span-2">
          <Card>
            <CardHeader>
              <CardTitle>Group Details</CardTitle>
              <CardDescription>
                Enter the basic information for your new group
              </CardDescription>
            </CardHeader>
            <CardContent>
              <Form {...form}>
                <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
                  <FormField
                    control={form.control}
                    name="name"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Group Name</FormLabel>
                        <FormControl>
                          <Input placeholder="e.g., Home, Family, Project Team" {...field} />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />

                  <FormField
                    control={form.control}
                    name="description"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Description (Optional)</FormLabel>
                        <FormControl>
                          <Textarea
                            placeholder="Describe the purpose of this group..."
                            className="resize-none"
                            {...field}
                          />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />

                  <div className="flex gap-2">
                    <Button
                      type="button"
                      variant="outline"
                      onClick={() => router.back()}
                      disabled={isLoading}
                    >
                      Cancel
                    </Button>
                    <Button type="submit" disabled={isLoading}>
                      {isLoading && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
                      Create Group
                    </Button>
                  </div>
                </form>
              </Form>
            </CardContent>
          </Card>
        </div>

        <div className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle className="text-lg">Tips for Group Creation</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              <div className="space-y-1">
                <div className="font-medium">Clear Naming</div>
                <p className="text-sm text-muted-foreground">
                  Use descriptive names that indicate the group&apos;s purpose
                </p>
              </div>
              
              <div className="space-y-1">
                <div className="font-medium">Member Roles</div>
                <p className="text-sm text-muted-foreground">
                  As creator, you&apos;ll be the manager and can invite others
                </p>
              </div>
              
              <div className="space-y-1">
                <div className="font-medium">Transparency</div>
                <p className="text-sm text-muted-foreground">
                  All transactions are visible to group members with audit logs
                </p>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="text-lg">Common Group Types</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              <div className="rounded-lg border p-3">
                <div className="font-medium">Home/Family</div>
                <p className="text-sm text-muted-foreground">
                  Track household expenses and contributions
                </p>
              </div>
              
              <div className="rounded-lg border p-3">
                <div className="font-medium">Project Team</div>
                <p className="text-sm text-muted-foreground">
                  Manage project budgets and shared costs
                </p>
              </div>
              
              <div className="rounded-lg border p-3">
                <div className="font-medium">Friends</div>
                <p className="text-sm text-muted-foreground">
                  Split bills and track shared expenses
                </p>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  )
}