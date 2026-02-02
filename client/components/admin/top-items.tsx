import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"

const topItems = [
  { name: "Butter Chicken", orders: 42, revenue: 8400, category: "Main Course" },
  { name: "Paneer Tikka", orders: 38, revenue: 5700, category: "Starters" },
  { name: "Biryani (Chicken)", orders: 35, revenue: 7000, category: "Main Course" },
  { name: "Dal Makhani", orders: 28, revenue: 4200, category: "Main Course" },
  { name: "Gulab Jamun", orders: 25, revenue: 2500, category: "Desserts" },
]

export function TopItems() {
  const maxOrders = Math.max(...topItems.map(item => item.orders))

  return (
    <Card>
      <CardHeader className="pb-3">
        <CardTitle className="text-base font-medium">Top Selling Items</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="space-y-4">
          {topItems.map((item, index) => (
            <div key={item.name} className="space-y-2">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <span className="w-6 h-6 rounded-full bg-primary/10 text-primary text-xs font-medium flex items-center justify-center">
                    {index + 1}
                  </span>
                  <div>
                    <p className="text-sm font-medium text-card-foreground">{item.name}</p>
                    <p className="text-xs text-muted-foreground">{item.category}</p>
                  </div>
                </div>
                <div className="text-right">
                  <p className="text-sm font-medium text-card-foreground">{"₹"}{item.revenue.toLocaleString()}</p>
                  <p className="text-xs text-muted-foreground">{item.orders} orders</p>
                </div>
              </div>
              <div className="h-1.5 rounded-full bg-secondary overflow-hidden">
                <div
                  className="h-full bg-primary rounded-full transition-all"
                  style={{ width: `${(item.orders / maxOrders) * 100}%` }}
                />
              </div>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  )
}
