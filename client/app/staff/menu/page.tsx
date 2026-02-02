"use client"

import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import { Search, ImageIcon } from "lucide-react"

interface MenuItem {
  id: string
  name: string
  description: string
  price: number
  category: string
  available: boolean
  isVeg: boolean
}

const categories = ["Starters", "Main Course", "Breads", "Rice", "Desserts", "Beverages"]

const menuItems: MenuItem[] = [
  { id: "1", name: "Butter Chicken", description: "Creamy tomato-based curry with tender chicken pieces", price: 280, category: "Main Course", available: true, isVeg: false },
  { id: "2", name: "Paneer Tikka", description: "Grilled cottage cheese marinated in spices", price: 220, category: "Starters", available: true, isVeg: true },
  { id: "3", name: "Dal Makhani", description: "Slow-cooked black lentils in rich creamy gravy", price: 180, category: "Main Course", available: true, isVeg: true },
  { id: "4", name: "Chicken Biryani", description: "Fragrant basmati rice with spiced chicken", price: 320, category: "Rice", available: true, isVeg: false },
  { id: "5", name: "Naan", description: "Soft leavened bread baked in tandoor", price: 40, category: "Breads", available: true, isVeg: true },
  { id: "6", name: "Gulab Jamun", description: "Deep-fried milk dumplings in sugar syrup", price: 100, category: "Desserts", available: true, isVeg: true },
  { id: "7", name: "Mango Lassi", description: "Sweet yogurt drink blended with mango pulp", price: 80, category: "Beverages", available: false, isVeg: true },
  { id: "8", name: "Tandoori Chicken", description: "Whole chicken marinated and roasted in clay oven", price: 350, category: "Starters", available: true, isVeg: false },
]

export default function StaffMenuPage() {
  const [search, setSearch] = useState("")
  const [activeCategory, setActiveCategory] = useState<string | null>(null)

  const filteredItems = menuItems.filter(item => {
    const matchesSearch = item.name.toLowerCase().includes(search.toLowerCase())
    const matchesCategory = !activeCategory || item.category === activeCategory
    return matchesSearch && matchesCategory
  })

  const groupedItems = filteredItems.reduce((acc, item) => {
    if (!acc[item.category]) acc[item.category] = []
    acc[item.category].push(item)
    return acc
  }, {} as Record<string, MenuItem[]>)

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-semibold text-foreground">Menu</h1>
        <p className="text-muted-foreground">Quick reference for menu items and availability.</p>
      </div>

      <div className="relative">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
        <Input
          type="search"
          placeholder="Search menu items..."
          className="pl-9"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
      </div>

      <div className="flex gap-2 overflow-x-auto pb-2">
        <button
          type="button"
          onClick={() => setActiveCategory(null)}
          className={`px-3 py-1.5 rounded-full text-sm font-medium whitespace-nowrap transition-colors ${
            !activeCategory ? "bg-primary text-primary-foreground" : "bg-secondary text-secondary-foreground hover:bg-secondary/80"
          }`}
        >
          All
        </button>
        {categories.map((cat) => (
          <button
            key={cat}
            type="button"
            onClick={() => setActiveCategory(cat)}
            className={`px-3 py-1.5 rounded-full text-sm font-medium whitespace-nowrap transition-colors ${
              activeCategory === cat ? "bg-primary text-primary-foreground" : "bg-secondary text-secondary-foreground hover:bg-secondary/80"
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      <div className="space-y-6">
        {Object.entries(groupedItems).map(([category, items]) => (
          <Card key={category}>
            <CardHeader className="pb-3">
              <CardTitle className="text-lg font-medium">{category}</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid gap-3">
                {items.map((item) => (
                  <div
                    key={item.id}
                    className={`flex items-center justify-between p-3 rounded-lg bg-secondary ${!item.available ? "opacity-50" : ""}`}
                  >
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-lg bg-muted flex items-center justify-center shrink-0">
                        <ImageIcon className="w-5 h-5 text-muted-foreground" />
                      </div>
                      <div>
                        <div className="flex items-center gap-2">
                          <p className="font-medium text-card-foreground">{item.name}</p>
                          <div className={`w-2.5 h-2.5 rounded-full border ${item.isVeg ? "border-green-500 bg-green-500/20" : "border-red-500 bg-red-500/20"}`} />
                          {!item.available && (
                            <Badge variant="outline" className="text-xs text-destructive border-destructive">
                              Out of Stock
                            </Badge>
                          )}
                        </div>
                        <p className="text-xs text-muted-foreground line-clamp-1">{item.description}</p>
                      </div>
                    </div>
                    <p className="text-lg font-semibold text-card-foreground">{"₹"}{item.price}</p>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  )
}
