"use client"

import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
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
import { Plus, QrCode, Download, Users, Clock } from "lucide-react"

interface Table {
  id: string
  number: number
  capacity: number
  status: "available" | "occupied" | "reserved"
  currentOrder?: string
  guests?: number
  occupiedSince?: string
}

const tables: Table[] = [
  { id: "T1", number: 1, capacity: 4, status: "occupied", currentOrder: "#1234", guests: 3, occupiedSince: "45 min" },
  { id: "T2", number: 2, capacity: 2, status: "available" },
  { id: "T3", number: 3, capacity: 4, status: "occupied", currentOrder: "#1232", guests: 2, occupiedSince: "20 min" },
  { id: "T4", number: 4, capacity: 6, status: "available" },
  { id: "T5", number: 5, capacity: 4, status: "occupied", currentOrder: "#1235", guests: 4, occupiedSince: "10 min" },
  { id: "T6", number: 6, capacity: 2, status: "reserved" },
  { id: "T7", number: 7, capacity: 8, status: "available" },
  { id: "T8", number: 8, capacity: 4, status: "occupied", currentOrder: "#1233", guests: 3, occupiedSince: "35 min" },
  { id: "T9", number: 9, capacity: 4, status: "available" },
  { id: "T10", number: 10, capacity: 6, status: "available" },
  { id: "T11", number: 11, capacity: 2, status: "available" },
  { id: "T12", number: 12, capacity: 4, status: "occupied", currentOrder: "#1231", guests: 2, occupiedSince: "1h 15m" },
]

const statusConfig: Record<string, { label: string; color: string; bg: string }> = {
  available: { label: "Available", color: "text-green-500", bg: "bg-green-500/10 border-green-500/30" },
  occupied: { label: "Occupied", color: "text-orange-500", bg: "bg-orange-500/10 border-orange-500/30" },
  reserved: { label: "Reserved", color: "text-blue-500", bg: "bg-blue-500/10 border-blue-500/30" },
}

export default function TablesPage() {
  const [isAddOpen, setIsAddOpen] = useState(false)
  const [selectedTable, setSelectedTable] = useState<Table | null>(null)

  const stats = {
    total: tables.length,
    available: tables.filter(t => t.status === "available").length,
    occupied: tables.filter(t => t.status === "occupied").length,
    reserved: tables.filter(t => t.status === "reserved").length,
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-semibold text-foreground">Tables & QR Codes</h1>
          <p className="text-muted-foreground">Manage your tables and generate QR codes for ordering.</p>
        </div>
        <div className="flex gap-2">
          <Button variant="outline">
            <Download className="w-4 h-4 mr-2" />
            Download All QR
          </Button>
          <Dialog open={isAddOpen} onOpenChange={setIsAddOpen}>
            <DialogTrigger asChild>
              <Button>
                <Plus className="w-4 h-4 mr-2" />
                Add Table
              </Button>
            </DialogTrigger>
            <DialogContent className="sm:max-w-md">
              <DialogHeader>
                <DialogTitle>Add New Table</DialogTitle>
              </DialogHeader>
              <form className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="table-number">Table Number</Label>
                  <Input id="table-number" type="number" placeholder="e.g., 13" />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="table-capacity">Seating Capacity</Label>
                  <Input id="table-capacity" type="number" placeholder="e.g., 4" />
                </div>
                <p className="text-sm text-muted-foreground">
                  A unique QR code will be automatically generated for this table.
                </p>
                <div className="flex gap-2 pt-2">
                  <Button type="submit" className="flex-1">Add Table</Button>
                  <Button type="button" variant="outline" onClick={() => setIsAddOpen(false)}>Cancel</Button>
                </div>
              </form>
            </DialogContent>
          </Dialog>
        </div>
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
        <Card>
          <CardContent className="p-4">
            <p className="text-sm text-muted-foreground">Total Tables</p>
            <p className="text-2xl font-bold text-card-foreground">{stats.total}</p>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4">
            <p className="text-sm text-muted-foreground">Available</p>
            <p className="text-2xl font-bold text-green-500">{stats.available}</p>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4">
            <p className="text-sm text-muted-foreground">Occupied</p>
            <p className="text-2xl font-bold text-orange-500">{stats.occupied}</p>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4">
            <p className="text-sm text-muted-foreground">Reserved</p>
            <p className="text-2xl font-bold text-blue-500">{stats.reserved}</p>
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader className="pb-3">
          <CardTitle className="text-lg font-medium">Table Layout</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-4">
            {tables.map((table) => {
              const status = statusConfig[table.status]
              return (
                <button
                  key={table.id}
                  type="button"
                  onClick={() => setSelectedTable(table)}
                  className={`p-4 rounded-xl border-2 ${status.bg} transition-all hover:scale-105 text-left`}
                >
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-lg font-bold text-card-foreground">T{table.number}</span>
                    <div className={`w-2 h-2 rounded-full ${status.color.replace("text-", "bg-")}`} />
                  </div>
                  <div className="flex items-center gap-1 text-xs text-muted-foreground">
                    <Users className="w-3 h-3" />
                    {table.guests ?? 0}/{table.capacity}
                  </div>
                  {table.occupiedSince && (
                    <div className="flex items-center gap-1 text-xs text-muted-foreground mt-1">
                      <Clock className="w-3 h-3" />
                      {table.occupiedSince}
                    </div>
                  )}
                </button>
              )
            })}
          </div>
        </CardContent>
      </Card>

      <Dialog open={!!selectedTable} onOpenChange={() => setSelectedTable(null)}>
        <DialogContent className="sm:max-w-md">
          <DialogHeader>
            <DialogTitle>Table {selectedTable?.number}</DialogTitle>
          </DialogHeader>
          {selectedTable && (
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <span className="text-muted-foreground">Status</span>
                <Badge className={statusConfig[selectedTable.status].bg} variant="outline">
                  {statusConfig[selectedTable.status].label}
                </Badge>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-muted-foreground">Capacity</span>
                <span className="font-medium text-foreground">{selectedTable.capacity} seats</span>
              </div>
              {selectedTable.currentOrder && (
                <div className="flex items-center justify-between">
                  <span className="text-muted-foreground">Current Order</span>
                  <span className="font-medium text-foreground">{selectedTable.currentOrder}</span>
                </div>
              )}

              <div className="border-t border-border pt-4">
                <p className="text-sm font-medium text-foreground mb-3">QR Code</p>
                <div className="bg-secondary rounded-lg p-6 flex flex-col items-center">
                  <div className="w-32 h-32 bg-foreground rounded-lg flex items-center justify-center">
                    <QrCode className="w-24 h-24 text-background" />
                  </div>
                  <p className="text-xs text-muted-foreground mt-3">Table {selectedTable.number} QR Code</p>
                </div>
              </div>

              <div className="flex gap-2">
                <Button className="flex-1">
                  <Download className="w-4 h-4 mr-2" />
                  Download QR
                </Button>
                <Button variant="outline" onClick={() => setSelectedTable(null)}>Close</Button>
              </div>
            </div>
          )}
        </DialogContent>
      </Dialog>
    </div>
  )
}
