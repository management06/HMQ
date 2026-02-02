import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import Link from "next/link"
import { ArrowRight } from "lucide-react"

const orders = [
  { id: "1234", table: "Table 5", items: 3, total: 450, status: "preparing", time: "2 min ago" },
  { id: "1233", table: "Table 8", items: 5, total: 780, status: "pending", time: "5 min ago" },
  { id: "1232", table: "Table 3", items: 2, total: 320, status: "ready", time: "8 min ago" },
  { id: "1231", table: "Table 12", items: 4, total: 590, status: "completed", time: "12 min ago" },
  { id: "1230", table: "Table 1", items: 6, total: 950, status: "completed", time: "15 min ago" },
]

const statusColors: Record<string, string> = {
  pending: "bg-yellow-500/10 text-yellow-500 hover:bg-yellow-500/20",
  preparing: "bg-blue-500/10 text-blue-500 hover:bg-blue-500/20",
  ready: "bg-green-500/10 text-green-500 hover:bg-green-500/20",
  completed: "bg-muted text-muted-foreground hover:bg-muted",
}

export function RecentOrders() {
  return (
    <Card>
      <CardHeader className="flex flex-row items-center justify-between pb-3">
        <CardTitle className="text-base font-medium">Recent Orders</CardTitle>
        <Button variant="ghost" size="sm" asChild>
          <Link href="/admin/orders">
            View All
            <ArrowRight className="w-4 h-4 ml-1" />
          </Link>
        </Button>
      </CardHeader>
      <CardContent>
        <div className="space-y-3">
          {orders.map((order) => (
            <div
              key={order.id}
              className="flex items-center justify-between p-3 rounded-lg bg-secondary"
            >
              <div className="flex items-center gap-4">
                <div>
                  <p className="text-sm font-medium text-card-foreground">#{order.id}</p>
                  <p className="text-xs text-muted-foreground">{order.table}</p>
                </div>
              </div>
              <div className="text-right">
                <p className="text-sm font-medium text-card-foreground">{"₹"}{order.total}</p>
                <p className="text-xs text-muted-foreground">{order.items} items</p>
              </div>
              <Badge className={statusColors[order.status]} variant="secondary">
                {order.status}
              </Badge>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  )
}
