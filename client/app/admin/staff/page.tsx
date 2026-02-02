"use client"

import { useState } from "react"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { Plus, Search, MoreVertical, User, Shield, ChefHat, CreditCard } from "lucide-react"

interface Staff {
  id: string
  name: string
  email: string
  role: "kitchen" | "cashier" | "waiter" | "manager"
  status: "active" | "inactive"
  lastActive: string
}

const staffMembers: Staff[] = [
  { id: "STF001", name: "Rajesh Kumar", email: "rajesh@restaurant.com", role: "kitchen", status: "active", lastActive: "Online now" },
  { id: "STF002", name: "Priya Sharma", email: "priya@restaurant.com", role: "cashier", status: "active", lastActive: "5 min ago" },
  { id: "STF003", name: "Amit Singh", email: "amit@restaurant.com", role: "waiter", status: "active", lastActive: "Online now" },
  { id: "STF004", name: "Sneha Patel", email: "sneha@restaurant.com", role: "waiter", status: "active", lastActive: "30 min ago" },
  { id: "STF005", name: "Vikram Reddy", email: "vikram@restaurant.com", role: "manager", status: "active", lastActive: "2 hours ago" },
  { id: "STF006", name: "Anita Gupta", email: "anita@restaurant.com", role: "kitchen", status: "inactive", lastActive: "2 days ago" },
]

const roleConfig: Record<string, { label: string; icon: typeof User; color: string }> = {
  kitchen: { label: "Kitchen", icon: ChefHat, color: "bg-orange-500/10 text-orange-500" },
  cashier: { label: "Cashier", icon: CreditCard, color: "bg-green-500/10 text-green-500" },
  waiter: { label: "Waiter", icon: User, color: "bg-blue-500/10 text-blue-500" },
  manager: { label: "Manager", icon: Shield, color: "bg-purple-500/10 text-purple-500" },
}

export default function StaffPage() {
  const [search, setSearch] = useState("")
  const [isAddOpen, setIsAddOpen] = useState(false)

  const filteredStaff = staffMembers.filter(staff =>
    staff.name.toLowerCase().includes(search.toLowerCase()) ||
    staff.email.toLowerCase().includes(search.toLowerCase()) ||
    staff.id.toLowerCase().includes(search.toLowerCase())
  )

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-semibold text-foreground">Staff Management</h1>
          <p className="text-muted-foreground">Create and manage staff accounts for your restaurant.</p>
        </div>
        <Dialog open={isAddOpen} onOpenChange={setIsAddOpen}>
          <DialogTrigger asChild>
            <Button>
              <Plus className="w-4 h-4 mr-2" />
              Add Staff
            </Button>
          </DialogTrigger>
          <DialogContent className="sm:max-w-md">
            <DialogHeader>
              <DialogTitle>Add Staff Member</DialogTitle>
            </DialogHeader>
            <form className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="staff-name">Full Name</Label>
                <Input id="staff-name" placeholder="Enter full name" />
              </div>
              <div className="space-y-2">
                <Label htmlFor="staff-email">Email</Label>
                <Input id="staff-email" type="email" placeholder="email@restaurant.com" />
              </div>
              <div className="space-y-2">
                <Label htmlFor="staff-role">Role</Label>
                <Select>
                  <SelectTrigger>
                    <SelectValue placeholder="Select role" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="kitchen">Kitchen Staff</SelectItem>
                    <SelectItem value="cashier">Cashier</SelectItem>
                    <SelectItem value="waiter">Waiter</SelectItem>
                    <SelectItem value="manager">Manager</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div className="space-y-2">
                <Label htmlFor="staff-password">Initial Password</Label>
                <Input id="staff-password" type="password" placeholder="Set initial password" />
              </div>
              <p className="text-xs text-muted-foreground">
                Staff member will be required to change password on first login.
              </p>
              <div className="flex gap-2 pt-2">
                <Button type="submit" className="flex-1">Create Account</Button>
                <Button type="button" variant="outline" onClick={() => setIsAddOpen(false)}>Cancel</Button>
              </div>
            </form>
          </DialogContent>
        </Dialog>
      </div>

      <div className="flex flex-col sm:flex-row gap-4">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
          <Input
            type="search"
            placeholder="Search by name, email, or ID..."
            className="pl-9"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>
      </div>

      <div className="grid gap-4">
        {filteredStaff.map((staff) => {
          const role = roleConfig[staff.role]
          const RoleIcon = role.icon
          return (
            <Card key={staff.id}>
              <CardContent className="p-4 sm:p-6">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 rounded-full bg-secondary flex items-center justify-center">
                      <span className="text-lg font-medium text-secondary-foreground">
                        {staff.name.split(" ").map(n => n[0]).join("")}
                      </span>
                    </div>
                    <div>
                      <div className="flex items-center gap-2">
                        <p className="font-semibold text-card-foreground">{staff.name}</p>
                        {staff.status === "inactive" && (
                          <Badge variant="outline" className="text-xs">Inactive</Badge>
                        )}
                      </div>
                      <p className="text-sm text-muted-foreground">{staff.email}</p>
                      <p className="text-xs text-muted-foreground mt-1">ID: {staff.id}</p>
                    </div>
                  </div>

                  <div className="flex items-center gap-4">
                    <div className="hidden sm:block text-right">
                      <Badge className={role.color} variant="secondary">
                        <RoleIcon className="w-3 h-3 mr-1" />
                        {role.label}
                      </Badge>
                      <p className="text-xs text-muted-foreground mt-2">{staff.lastActive}</p>
                    </div>
                    <DropdownMenu>
                      <DropdownMenuTrigger asChild>
                        <Button variant="ghost" size="icon">
                          <MoreVertical className="w-4 h-4" />
                        </Button>
                      </DropdownMenuTrigger>
                      <DropdownMenuContent align="end">
                        <DropdownMenuItem>Edit Details</DropdownMenuItem>
                        <DropdownMenuItem>Reset Password</DropdownMenuItem>
                        <DropdownMenuItem>Change Role</DropdownMenuItem>
                        <DropdownMenuItem className="text-destructive">
                          {staff.status === "active" ? "Deactivate" : "Activate"}
                        </DropdownMenuItem>
                      </DropdownMenuContent>
                    </DropdownMenu>
                  </div>
                </div>
              </CardContent>
            </Card>
          )
        })}
      </div>

      <Card>
        <CardContent className="p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="font-medium text-card-foreground">Staff Accounts</p>
              <p className="text-sm text-muted-foreground">
                {staffMembers.filter(s => s.status === "active").length} active of {staffMembers.length} total
              </p>
            </div>
            <div className="text-right">
              <p className="text-sm text-muted-foreground">Plan Limit</p>
              <p className="font-medium text-card-foreground">8 staff accounts</p>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
