"use client"

import { useState } from "react"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Input } from "@/components/ui/input"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog"
import { Search, Clock, CheckCircle2, XCircle, ChefHat, Eye } from "lucide-react"

type OrderStatus = "pending" | "preparing" | "ready" | "completed" | "cancelled"

interface OrderItem {
  name: string
  quantity: number
  price: number
  notes?: string
}

interface Order {
  id: string
  table: string
  items: OrderItem[]
  total: number
  status: OrderStatus
  time: string
  customer?: string
  paymentStatus: "paid" | "pending"
}

const orders: Order[] = [
  {
    id: "1234",
    table: "Table 5",
    items: [
      { name: "Butter Chicken", quantity: 2, price: 280 },
      { name: "Naan", quantity: 4, price: 40 },
      { name: "Raita", quantity: 1, price: 60 }
    ],
    total: 700,
    status: "preparing",
    time: "2 min ago",
    customer: "Amit Kumar",
    paymentStatus: "pending"
  },
  {
    id: "1233",
    table: "Table 8",
    items: [
      { name: "Paneer Tikka", quantity: 1, price: 220 },
      { name: "Dal Makhani", quantity: 1, price: 180 },
      { name: "Jeera Rice", quantity: 2, price: 120 },
      { name: "Gulab Jamun", quantity: 2, price: 100 }
    ],
    total: 740,
    status: "pending",
    time: "5 min ago",
    paymentStatus: "pending"
  },
  {
    id: "1232",
    table: "Table 3",
    items: [
      { name: "Chicken Biryani", quantity: 2, price: 320 }
    ],
    total: 640,
    status: "ready",
    time: "8 min ago",
    customer: "Priya Sharma",
    paymentStatus: "paid"
  },
  {
    id: "1231",
    table: "Table 12",
    items: [
      { name: "Tandoori Platter", quantity: 1, price: 450 },
      { name: "Roti", quantity: 6, price: 90 }
    ],
    total: 540,
    status: "completed",
    time: "12 min ago",
    paymentStatus: "paid"
  },
  {
    id: "1230",
    table: "Table 1",
    items: [
      { name: "Veg Thali", quantity: 3, price: 250 },
      { name: "Lassi", quantity: 3, price: 80 }
    ],
    total: 990,
    status: "completed",
    time: "15 min ago",
    paymentStatus: "paid"
  },
]

const statusConfig: Record<OrderStatus, { label: string; color: string; icon: typeof Clock }> = {
  pending: { label: "Pending", color: "bg-yellow-500/10 text-yellow-500", icon: Clock },
  preparing: { label: "Preparing", color: "bg-blue-500/10 text-blue-500", icon: ChefHat },
  ready: { label: "Ready", color: "bg-green-500/10 text-green-500", icon: CheckCircle2 },
  completed: { label: "Completed", color: "bg-muted text-muted-foreground", icon: CheckCircle2 },
  cancelled: { label: "Cancelled", color: "bg-red-500/10 text-red-500", icon: XCircle },
}

export default function OrdersPage() {
  const [filter, setFilter] = useState<string>("all")
  const [search, setSearch] = useState("")
  const [selectedOrder, setSelectedOrder] = useState<Order | null>(null)

  const filteredOrders = orders.filter(order => {
    const matchesFilter = filter === "all" || order.status === filter
    const matchesSearch = order.id.includes(search) || order.table.toLowerCase().includes(search.toLowerCase())
    return matchesFilter && matchesSearch
  })

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-semibold text-foreground">Orders</h1>
        <p className="text-muted-foreground">Manage and track all your orders in real-time.</p>
      </div>

      <div className="flex flex-col sm:flex-row gap-4">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
          <Input
            type="search"
            placeholder="Search by order ID or table..."
            className="pl-9"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>
        <Select value={filter} onValueChange={setFilter}>
          <SelectTrigger className="w-full sm:w-40">
            <SelectValue placeholder="Filter by status" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All Orders</SelectItem>
            <SelectItem value="pending">Pending</SelectItem>
            <SelectItem value="preparing">Preparing</SelectItem>
            <SelectItem value="ready">Ready</SelectItem>
            <SelectItem value="completed">Completed</SelectItem>
            <SelectItem value="cancelled">Cancelled</SelectItem>
          </SelectContent>
        </Select>
      </div>

      <div className="grid gap-4">
        {filteredOrders.map((order) => {
          const status = statusConfig[order.status]
          const StatusIcon = status.icon
          return (
            <Card key={order.id}>
              <CardContent className="p-4 sm:p-6">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  <div className="flex items-start gap-4">
                    <div className={`w-10 h-10 rounded-lg ${status.color} flex items-center justify-center shrink-0`}>
                      <StatusIcon className="w-5 h-5" />
                    </div>
                    <div>
                      <div className="flex items-center gap-2">
                        <p className="font-semibold text-card-foreground">Order #{order.id}</p>
                        <Badge className={status.color} variant="secondary">
                          {status.label}
                        </Badge>
                      </div>
                      <p className="text-sm text-muted-foreground mt-1">
                        {order.table} {order.customer && `• ${order.customer}`}
                      </p>
                      <p className="text-xs text-muted-foreground mt-1">{order.time}</p>
                    </div>
                  </div>

                  <div className="flex items-center gap-4">
                    <div className="text-right">
                      <p className="text-lg font-semibold text-card-foreground">{"₹"}{order.total}</p>
                      <p className="text-xs text-muted-foreground">{order.items.length} items</p>
                    </div>
                    <Button variant="outline" size="sm" onClick={() => setSelectedOrder(order)}>
                      <Eye className="w-4 h-4 mr-1" />
                      View
                    </Button>
                  </div>
                </div>
              </CardContent>
            </Card>
          )
        })}
      </div>

      <Dialog open={!!selectedOrder} onOpenChange={() => setSelectedOrder(null)}>
        <DialogContent className="sm:max-w-md">
          <DialogHeader>
            <DialogTitle>Order #{selectedOrder?.id}</DialogTitle>
          </DialogHeader>
          {selectedOrder && (
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <span className="text-sm text-muted-foreground">{selectedOrder.table}</span>
                <Badge className={statusConfig[selectedOrder.status].color} variant="secondary">
                  {statusConfig[selectedOrder.status].label}
                </Badge>
              </div>

              <div className="border-t border-border pt-4 space-y-3">
                {selectedOrder.items.map((item, index) => (
                  <div key={index} className="flex items-center justify-between">
                    <div>
                      <p className="text-sm font-medium text-foreground">{item.name}</p>
                      <p className="text-xs text-muted-foreground">Qty: {item.quantity}</p>
                    </div>
                    <p className="text-sm font-medium text-foreground">{"₹"}{item.price * item.quantity}</p>
                  </div>
                ))}
              </div>

              <div className="border-t border-border pt-4 flex items-center justify-between">
                <span className="font-semibold text-foreground">Total</span>
                <span className="text-lg font-bold text-foreground">{"₹"}{selectedOrder.total}</span>
              </div>

              <div className="flex gap-2 pt-2">
                {selectedOrder.status === "pending" && (
                  <Button className="flex-1">Start Preparing</Button>
                )}
                {selectedOrder.status === "preparing" && (
                  <Button className="flex-1">Mark Ready</Button>
                )}
                {selectedOrder.status === "ready" && (
                  <Button className="flex-1">Complete Order</Button>
                )}
                <Button variant="outline" onClick={() => setSelectedOrder(null)}>Close</Button>
              </div>
            </div>
          )}
        </DialogContent>
      </Dialog>
    </div>
  )
}
