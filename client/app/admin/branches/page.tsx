"use client"

import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { 
  Plus, 
  Building2, 
  MapPin, 
  Phone, 
  Users, 
  UtensilsCrossed,
  MoreVertical,
  TrendingUp,
  Clock,
  CheckCircle2,
  XCircle
} from "lucide-react"

interface Branch {
  id: string
  name: string
  address: string
  phone: string
  manager: string
  status: "active" | "inactive"
  tables: number
  staff: number
  todayOrders: number
  todayRevenue: number
  operatingHours: string
}

const branches: Branch[] = [
  {
    id: "BR001",
    name: "Spice Garden - Koramangala",
    address: "123 Food Street, Koramangala, Bangalore - 560034",
    phone: "+91 98765 43210",
    manager: "Vikram Reddy",
    status: "active",
    tables: 15,
    staff: 8,
    todayOrders: 47,
    todayRevenue: 28450,
    operatingHours: "11:00 AM - 11:00 PM"
  },
  {
    id: "BR002",
    name: "Spice Garden - Indiranagar",
    address: "456 Dine Avenue, Indiranagar, Bangalore - 560038",
    phone: "+91 98765 43211",
    manager: "Priya Menon",
    status: "active",
    tables: 20,
    staff: 12,
    todayOrders: 62,
    todayRevenue: 41200,
    operatingHours: "11:00 AM - 11:30 PM"
  },
  {
    id: "BR003",
    name: "Spice Garden - HSR Layout",
    address: "789 Sector 4, HSR Layout, Bangalore - 560102",
    phone: "+91 98765 43212",
    manager: "Amit Kumar",
    status: "inactive",
    tables: 12,
    staff: 6,
    todayOrders: 0,
    todayRevenue: 0,
    operatingHours: "Temporarily Closed"
  },
]

export default function BranchesPage() {
  const [isAddOpen, setIsAddOpen] = useState(false)
  const [selectedBranch, setSelectedBranch] = useState<Branch | null>(null)

  const activeBranches = branches.filter(b => b.status === "active")
  const totalTables = branches.reduce((sum, b) => sum + b.tables, 0)
  const totalStaff = branches.reduce((sum, b) => sum + b.staff, 0)
  const totalRevenue = branches.reduce((sum, b) => sum + b.todayRevenue, 0)

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-semibold text-foreground">Branches</h1>
          <p className="text-muted-foreground">Manage your restaurant locations and branches.</p>
        </div>
        <Dialog open={isAddOpen} onOpenChange={setIsAddOpen}>
          <DialogTrigger asChild>
            <Button>
              <Plus className="w-4 h-4 mr-2" />
              Add Branch
            </Button>
          </DialogTrigger>
          <DialogContent className="sm:max-w-lg">
            <DialogHeader>
              <DialogTitle>Add New Branch</DialogTitle>
            </DialogHeader>
            <form className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="branch-name">Branch Name</Label>
                <Input id="branch-name" placeholder="e.g., Spice Garden - JP Nagar" />
              </div>
              <div className="space-y-2">
                <Label htmlFor="branch-address">Address</Label>
                <Textarea id="branch-address" placeholder="Full address" rows={2} />
              </div>
              <div className="grid gap-4 sm:grid-cols-2">
                <div className="space-y-2">
                  <Label htmlFor="branch-phone">Phone Number</Label>
                  <Input id="branch-phone" type="tel" placeholder="+91 98765 43210" />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="branch-tables">Number of Tables</Label>
                  <Input id="branch-tables" type="number" placeholder="15" />
                </div>
              </div>
              <div className="space-y-2">
                <Label>Assign Manager</Label>
                <Select>
                  <SelectTrigger>
                    <SelectValue placeholder="Select a manager" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="new">+ Create New Manager</SelectItem>
                    <SelectItem value="vikram">Vikram Reddy</SelectItem>
                    <SelectItem value="priya">Priya Menon</SelectItem>
                    <SelectItem value="amit">Amit Kumar</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div className="grid gap-4 sm:grid-cols-2">
                <div className="space-y-2">
                  <Label>Opening Time</Label>
                  <Input type="time" defaultValue="11:00" />
                </div>
                <div className="space-y-2">
                  <Label>Closing Time</Label>
                  <Input type="time" defaultValue="23:00" />
                </div>
              </div>
              <div className="flex gap-2 pt-2">
                <Button type="submit" className="flex-1">Create Branch</Button>
                <Button type="button" variant="outline" onClick={() => setIsAddOpen(false)}>Cancel</Button>
              </div>
            </form>
          </DialogContent>
        </Dialog>
      </div>

      {/* Overview Stats */}
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center">
                <Building2 className="w-5 h-5 text-primary" />
              </div>
              <div>
                <p className="text-sm text-muted-foreground">Active Branches</p>
                <p className="text-2xl font-semibold text-card-foreground">{activeBranches.length}</p>
              </div>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-lg bg-blue-500/10 flex items-center justify-center">
                <UtensilsCrossed className="w-5 h-5 text-blue-500" />
              </div>
              <div>
                <p className="text-sm text-muted-foreground">Total Tables</p>
                <p className="text-2xl font-semibold text-card-foreground">{totalTables}</p>
              </div>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-lg bg-green-500/10 flex items-center justify-center">
                <Users className="w-5 h-5 text-green-500" />
              </div>
              <div>
                <p className="text-sm text-muted-foreground">Total Staff</p>
                <p className="text-2xl font-semibold text-card-foreground">{totalStaff}</p>
              </div>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-lg bg-orange-500/10 flex items-center justify-center">
                <TrendingUp className="w-5 h-5 text-orange-500" />
              </div>
              <div>
                <p className="text-sm text-muted-foreground">Today&apos;s Revenue</p>
                <p className="text-2xl font-semibold text-card-foreground">&#8377;{totalRevenue.toLocaleString()}</p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Branch Cards */}
      <div className="grid gap-6 lg:grid-cols-2">
        {branches.map((branch) => (
          <Card key={branch.id} className={branch.status === "inactive" ? "opacity-75" : ""}>
            <CardHeader className="pb-3">
              <div className="flex items-start justify-between">
                <div className="flex items-start gap-3">
                  <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center">
                    <Building2 className="w-6 h-6 text-primary" />
                  </div>
                  <div>
                    <CardTitle className="text-lg">{branch.name}</CardTitle>
                    <div className="flex items-center gap-2 mt-1">
                      {branch.status === "active" ? (
                        <Badge className="bg-green-500/10 text-green-500">
                          <CheckCircle2 className="w-3 h-3 mr-1" />
                          Active
                        </Badge>
                      ) : (
                        <Badge variant="secondary" className="bg-muted text-muted-foreground">
                          <XCircle className="w-3 h-3 mr-1" />
                          Inactive
                        </Badge>
                      )}
                    </div>
                  </div>
                </div>
                <DropdownMenu>
                  <DropdownMenuTrigger asChild>
                    <Button variant="ghost" size="icon">
                      <MoreVertical className="w-4 h-4" />
                    </Button>
                  </DropdownMenuTrigger>
                  <DropdownMenuContent align="end">
                    <DropdownMenuItem onClick={() => setSelectedBranch(branch)}>View Details</DropdownMenuItem>
                    <DropdownMenuItem>Edit Branch</DropdownMenuItem>
                    <DropdownMenuItem>Manage Tables</DropdownMenuItem>
                    <DropdownMenuItem>View Staff</DropdownMenuItem>
                    <DropdownMenuItem className="text-destructive">
                      {branch.status === "active" ? "Deactivate" : "Activate"}
                    </DropdownMenuItem>
                  </DropdownMenuContent>
                </DropdownMenu>
              </div>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-2 text-sm">
                <div className="flex items-start gap-2 text-muted-foreground">
                  <MapPin className="w-4 h-4 mt-0.5 shrink-0" />
                  <span>{branch.address}</span>
                </div>
                <div className="flex items-center gap-2 text-muted-foreground">
                  <Phone className="w-4 h-4 shrink-0" />
                  <span>{branch.phone}</span>
                </div>
                <div className="flex items-center gap-2 text-muted-foreground">
                  <Clock className="w-4 h-4 shrink-0" />
                  <span>{branch.operatingHours}</span>
                </div>
                <div className="flex items-center gap-2 text-muted-foreground">
                  <Users className="w-4 h-4 shrink-0" />
                  <span>Manager: {branch.manager}</span>
                </div>
              </div>

              <div className="grid grid-cols-4 gap-4 pt-3 border-t border-border">
                <div className="text-center">
                  <p className="text-lg font-semibold text-card-foreground">{branch.tables}</p>
                  <p className="text-xs text-muted-foreground">Tables</p>
                </div>
                <div className="text-center">
                  <p className="text-lg font-semibold text-card-foreground">{branch.staff}</p>
                  <p className="text-xs text-muted-foreground">Staff</p>
                </div>
                <div className="text-center">
                  <p className="text-lg font-semibold text-card-foreground">{branch.todayOrders}</p>
                  <p className="text-xs text-muted-foreground">Orders</p>
                </div>
                <div className="text-center">
                  <p className="text-lg font-semibold text-primary">&#8377;{branch.todayRevenue.toLocaleString()}</p>
                  <p className="text-xs text-muted-foreground">Revenue</p>
                </div>
              </div>

              <div className="flex gap-2 pt-2">
                <Button variant="outline" size="sm" className="flex-1 bg-transparent">View Orders</Button>
                <Button variant="outline" size="sm" className="flex-1 bg-transparent">View Analytics</Button>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Branch Details Dialog */}
      <Dialog open={!!selectedBranch} onOpenChange={() => setSelectedBranch(null)}>
        <DialogContent className="sm:max-w-lg">
          <DialogHeader>
            <DialogTitle>{selectedBranch?.name}</DialogTitle>
          </DialogHeader>
          {selectedBranch && (
            <div className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <p className="text-sm text-muted-foreground">Branch ID</p>
                  <p className="font-medium text-foreground">{selectedBranch.id}</p>
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">Status</p>
                  <Badge className={selectedBranch.status === "active" ? "bg-green-500/10 text-green-500" : "bg-muted text-muted-foreground"}>
                    {selectedBranch.status === "active" ? "Active" : "Inactive"}
                  </Badge>
                </div>
              </div>
              <div>
                <p className="text-sm text-muted-foreground">Address</p>
                <p className="font-medium text-foreground">{selectedBranch.address}</p>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <p className="text-sm text-muted-foreground">Phone</p>
                  <p className="font-medium text-foreground">{selectedBranch.phone}</p>
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">Manager</p>
                  <p className="font-medium text-foreground">{selectedBranch.manager}</p>
                </div>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <p className="text-sm text-muted-foreground">Operating Hours</p>
                  <p className="font-medium text-foreground">{selectedBranch.operatingHours}</p>
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">Tables</p>
                  <p className="font-medium text-foreground">{selectedBranch.tables} tables</p>
                </div>
              </div>
              <div className="flex gap-2 pt-2">
                <Button className="flex-1">Edit Branch</Button>
                <Button variant="outline" onClick={() => setSelectedBranch(null)}>Close</Button>
              </div>
            </div>
          )}
        </DialogContent>
      </Dialog>

      {/* Plan Notice */}
      <Card className="border-primary/20 bg-primary/5">
        <CardContent className="p-4">
          <div className="flex items-center justify-between">
            <div>
              <p className="font-medium text-card-foreground">Multi-Branch Management</p>
              <p className="text-sm text-muted-foreground">
                You&apos;re on the <strong>Premium</strong> plan with support for up to 5 branches.
              </p>
            </div>
            <Button variant="outline">Upgrade Plan</Button>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
