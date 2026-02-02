"use client"

import { useState } from "react"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog"
import { Clock, ChefHat, CheckCircle2, Bell, Timer } from "lucide-react"

type OrderStatus = "pending" | "preparing" | "ready"

interface OrderItem {
  name: string
  quantity: number
  notes?: string
}

interface Order {
  id: string
  table: string
  items: OrderItem[]
  status: OrderStatus
  time: string
  priority?: boolean
}

const orders: Order[] = [
  {
    id: "1234",
    table: "Table 5",
    items: [
      { name: "Butter Chicken", quantity: 2, notes: "Extra spicy" },
      { name: "Naan", quantity: 4 },
      { name: "Raita", quantity: 1 }
    ],
    status: "pending",
    time: "2 min ago",
    priority: true
  },
  {
    id: "1233",
    table: "Table 8",
    items: [
      { name: "Paneer Tikka", quantity: 1 },
      { name: "Dal Makhani", quantity: 1 },
      { name: "Jeera Rice", quantity: 2 },
      { name: "Gulab Jamun", quantity: 2 }
    ],
    status: "preparing",
    time: "8 min ago"
  },
  {
    id: "1232",
    table: "Table 3",
    items: [
      { name: "Chicken Biryani", quantity: 2, notes: "No onions" }
    ],
    status: "preparing",
    time: "12 min ago"
  },
  {
    id: "1231",
    table: "Table 12",
    items: [
      { name: "Tandoori Platter", quantity: 1 },
      { name: "Roti", quantity: 6 }
    ],
    status: "ready",
    time: "15 min ago"
  },
  {
    id: "1230",
    table: "Table 1",
    items: [
      { name: "Veg Thali", quantity: 2 }
    ],
    status: "ready",
    time: "18 min ago"
  },
]

const statusConfig: Record<OrderStatus, { label: string; color: string; icon: typeof Clock }> = {
  pending: { label: "New", color: "bg-yellow-500/10 text-yellow-500 border-yellow-500/30", icon: Bell },
  preparing: { label: "Preparing", color: "bg-blue-500/10 text-blue-500 border-blue-500/30", icon: ChefHat },
  ready: { label: "Ready", color: "bg-green-500/10 text-green-500 border-green-500/30", icon: CheckCircle2 },
}

export default function StaffDashboard() {
  const [selectedOrder, setSelectedOrder] = useState<Order | null>(null)
  const [activeTab, setActiveTab] = useState("all")

  const pendingCount = orders.filter(o => o.status === "pending").length
  const preparingCount = orders.filter(o => o.status === "preparing").length
  const readyCount = orders.filter(o => o.status === "ready").length

  const filteredOrders = activeTab === "all" 
    ? orders 
    : orders.filter(o => o.status === activeTab)

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-semibold text-foreground">Orders</h1>
          <p className="text-muted-foreground">Manage incoming orders in real-time.</p>
        </div>
        <div className="flex items-center gap-2">
          <div className="flex items-center gap-1 px-3 py-1.5 rounded-full bg-yellow-500/10 text-yellow-500 text-sm font-medium">
            <Bell className="w-4 h-4" />
            {pendingCount} new
          </div>
        </div>
      </div>

      <Tabs value={activeTab} onValueChange={setActiveTab}>
        <TabsList className="grid w-full grid-cols-4">
          <TabsTrigger value="all">
            All ({orders.length})
          </TabsTrigger>
          <TabsTrigger value="pending" className="data-[state=active]:text-yellow-500">
            New ({pendingCount})
          </TabsTrigger>
          <TabsTrigger value="preparing" className="data-[state=active]:text-blue-500">
            Preparing ({preparingCount})
          </TabsTrigger>
          <TabsTrigger value="ready" className="data-[state=active]:text-green-500">
            Ready ({readyCount})
          </TabsTrigger>
        </TabsList>

        <TabsContent value={activeTab} className="mt-4">
          <div className="space-y-3">
            {filteredOrders.map((order) => {
              const status = statusConfig[order.status]
              const StatusIcon = status.icon
              return (
                <Card
                  key={order.id}
                  className={`cursor-pointer transition-all hover:border-primary/50 ${order.priority ? "border-yellow-500/50" : ""}`}
                  onClick={() => setSelectedOrder(order)}
                >
                  <CardContent className="p-4">
                    <div className="flex items-start justify-between">
                      <div className="flex items-start gap-3">
                        <div className={`w-10 h-10 rounded-lg ${status.color} flex items-center justify-center shrink-0`}>
                          <StatusIcon className="w-5 h-5" />
                        </div>
                        <div>
                          <div className="flex items-center gap-2">
                            <p className="font-semibold text-card-foreground">#{order.id}</p>
                            <Badge variant="outline">{order.table}</Badge>
                            {order.priority && (
                              <Badge className="bg-yellow-500/10 text-yellow-500 border-yellow-500/30" variant="outline">
                                Priority
                              </Badge>
                            )}
                          </div>
                          <div className="mt-2 space-y-1">
                            {order.items.slice(0, 2).map((item, i) => (
                              <p key={i} className="text-sm text-muted-foreground">
                                {item.quantity}x {item.name}
                                {item.notes && <span className="text-primary"> ({item.notes})</span>}
                              </p>
                            ))}
                            {order.items.length > 2 && (
                              <p className="text-sm text-muted-foreground">
                                +{order.items.length - 2} more items
                              </p>
                            )}
                          </div>
                        </div>
                      </div>
                      <div className="text-right">
                        <div className="flex items-center gap-1 text-xs text-muted-foreground">
                          <Timer className="w-3 h-3" />
                          {order.time}
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              )
            })}
          </div>
        </TabsContent>
      </Tabs>

      <Dialog open={!!selectedOrder} onOpenChange={() => setSelectedOrder(null)}>
        <DialogContent className="sm:max-w-md">
          <DialogHeader>
            <DialogTitle className="flex items-center gap-2">
              Order #{selectedOrder?.id}
              {selectedOrder && (
                <Badge className={statusConfig[selectedOrder.status].color} variant="outline">
                  {statusConfig[selectedOrder.status].label}
                </Badge>
              )}
            </DialogTitle>
          </DialogHeader>
          {selectedOrder && (
            <div className="space-y-4">
              <div className="flex items-center justify-between text-sm">
                <span className="text-muted-foreground">{selectedOrder.table}</span>
                <span className="text-muted-foreground">{selectedOrder.time}</span>
              </div>

              <div className="border-t border-border pt-4 space-y-3">
                {selectedOrder.items.map((item, index) => (
                  <div key={index} className="flex items-start justify-between">
                    <div>
                      <p className="font-medium text-foreground">
                        {item.quantity}x {item.name}
                      </p>
                      {item.notes && (
                        <p className="text-sm text-primary">{item.notes}</p>
                      )}
                    </div>
                  </div>
                ))}
              </div>

              <div className="flex gap-2 pt-4 border-t border-border">
                {selectedOrder.status === "pending" && (
                  <Button className="flex-1">
                    <ChefHat className="w-4 h-4 mr-2" />
                    Start Preparing
                  </Button>
                )}
                {selectedOrder.status === "preparing" && (
                  <Button className="flex-1">
                    <CheckCircle2 className="w-4 h-4 mr-2" />
                    Mark Ready
                  </Button>
                )}
                {selectedOrder.status === "ready" && (
                  <Button className="flex-1 bg-transparent" variant="outline">
                    <CheckCircle2 className="w-4 h-4 mr-2" />
                    Order Picked Up
                  </Button>
                )}
                <Button variant="outline" onClick={() => setSelectedOrder(null)}>
                  Close
                </Button>
              </div>
            </div>
          )}
        </DialogContent>
      </Dialog>
    </div>
  )
}
