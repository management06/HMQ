import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { IndianRupee, ShoppingCart, Users, TrendingUp, Clock, CheckCircle2, XCircle, Timer } from "lucide-react"
import { RecentOrders } from "@/components/admin/recent-orders"
import { TopItems } from "@/components/admin/top-items"

const stats = [
  {
    title: "Today's Revenue",
    value: "12,450",
    prefix: "₹",
    change: "+12.5%",
    trend: "up",
    icon: IndianRupee
  },
  {
    title: "Total Orders",
    value: "48",
    change: "+8.2%",
    trend: "up",
    icon: ShoppingCart
  },
  {
    title: "Active Tables",
    value: "12",
    suffix: "/20",
    icon: Users
  },
  {
    title: "Avg. Order Value",
    value: "259",
    prefix: "₹",
    change: "+5.1%",
    trend: "up",
    icon: TrendingUp
  }
]

const orderStats = [
  { label: "Pending", value: 5, icon: Clock, color: "text-yellow-500" },
  { label: "Preparing", value: 8, icon: Timer, color: "text-blue-500" },
  { label: "Completed", value: 32, icon: CheckCircle2, color: "text-green-500" },
  { label: "Cancelled", value: 3, icon: XCircle, color: "text-red-500" }
]

export default function AdminDashboard() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-semibold text-foreground">Dashboard</h1>
        <p className="text-muted-foreground">Welcome back! Here is what is happening today.</p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {stats.map((stat) => (
          <Card key={stat.title}>
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-muted-foreground">{stat.title}</p>
                  <p className="text-2xl font-bold text-card-foreground mt-1">
                    {stat.prefix}{stat.value}{stat.suffix}
                  </p>
                  {stat.change && (
                    <p className={`text-xs mt-1 ${stat.trend === "up" ? "text-green-500" : "text-red-500"}`}>
                      {stat.change} from yesterday
                    </p>
                  )}
                </div>
                <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center">
                  <stat.icon className="w-6 h-6 text-primary" />
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      <Card>
        <CardHeader className="pb-3">
          <CardTitle className="text-base font-medium">Order Status Overview</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
            {orderStats.map((stat) => (
              <div key={stat.label} className="flex items-center gap-3 p-3 rounded-lg bg-secondary">
                <stat.icon className={`w-5 h-5 ${stat.color}`} />
                <div>
                  <p className="text-2xl font-bold text-card-foreground">{stat.value}</p>
                  <p className="text-xs text-muted-foreground">{stat.label}</p>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <RecentOrders />
        <TopItems />
      </div>
    </div>
  )
}
