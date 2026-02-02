"use client"

import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Switch } from "@/components/ui/switch"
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
import { Plus, Search, Edit2, Trash2, ImageIcon } from "lucide-react"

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

export default function MenuPage() {
  const [search, setSearch] = useState("")
  const [categoryFilter, setCategoryFilter] = useState<string>("all")
  const [isAddOpen, setIsAddOpen] = useState(false)

  const filteredItems = menuItems.filter(item => {
    const matchesSearch = item.name.toLowerCase().includes(search.toLowerCase())
    const matchesCategory = categoryFilter === "all" || item.category === categoryFilter
    return matchesSearch && matchesCategory
  })

  const groupedItems = filteredItems.reduce((acc, item) => {
    if (!acc[item.category]) acc[item.category] = []
    acc[item.category].push(item)
    return acc
  }, {} as Record<string, MenuItem[]>)

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-semibold text-foreground">Menu Management</h1>
          <p className="text-muted-foreground">Add, edit, and manage your menu items.</p>
        </div>
        <Dialog open={isAddOpen} onOpenChange={setIsAddOpen}>
          <DialogTrigger asChild>
            <Button>
              <Plus className="w-4 h-4 mr-2" />
              Add Item
            </Button>
          </DialogTrigger>
          <DialogContent className="sm:max-w-lg">
            <DialogHeader>
              <DialogTitle>Add Menu Item</DialogTitle>
            </DialogHeader>
            <form className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="name">Item Name</Label>
                <Input id="name" placeholder="e.g., Butter Chicken" />
              </div>
              <div className="space-y-2">
                <Label htmlFor="description">Description</Label>
                <Textarea id="description" placeholder="Brief description of the dish" />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="price">Price (INR)</Label>
                  <Input id="price" type="number" placeholder="280" />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="category">Category</Label>
                  <Select>
                    <SelectTrigger>
                      <SelectValue placeholder="Select category" />
                    </SelectTrigger>
                    <SelectContent>
                      {categories.map((cat) => (
                        <SelectItem key={cat} value={cat}>{cat}</SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
              </div>
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <Switch id="veg" />
                  <Label htmlFor="veg">Vegetarian</Label>
                </div>
                <div className="flex items-center gap-2">
                  <Switch id="available" defaultChecked />
                  <Label htmlFor="available">Available</Label>
                </div>
              </div>
              <div className="space-y-2">
                <Label>Item Image</Label>
                <div className="border-2 border-dashed border-border rounded-lg p-6 text-center">
                  <ImageIcon className="w-8 h-8 mx-auto text-muted-foreground" />
                  <p className="text-sm text-muted-foreground mt-2">Drop image here or click to upload</p>
                </div>
              </div>
              <div className="flex gap-2 pt-2">
                <Button type="submit" className="flex-1">Add Item</Button>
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
            placeholder="Search menu items..."
            className="pl-9"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>
        <Select value={categoryFilter} onValueChange={setCategoryFilter}>
          <SelectTrigger className="w-full sm:w-48">
            <SelectValue placeholder="All Categories" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All Categories</SelectItem>
            {categories.map((cat) => (
              <SelectItem key={cat} value={cat}>{cat}</SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>

      <div className="space-y-6">
        {Object.entries(groupedItems).map(([category, items]) => (
          <Card key={category}>
            <CardHeader className="pb-3">
              <CardTitle className="text-lg font-medium">{category}</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid gap-4">
                {items.map((item) => (
                  <div
                    key={item.id}
                    className="flex items-center justify-between p-4 rounded-lg bg-secondary"
                  >
                    <div className="flex items-center gap-4">
                      <div className="w-12 h-12 rounded-lg bg-muted flex items-center justify-center">
                        <ImageIcon className="w-6 h-6 text-muted-foreground" />
                      </div>
                      <div>
                        <div className="flex items-center gap-2">
                          <p className="font-medium text-card-foreground">{item.name}</p>
                          <div className={`w-3 h-3 rounded-full border ${item.isVeg ? "border-green-500 bg-green-500/20" : "border-red-500 bg-red-500/20"}`} />
                          {!item.available && (
                            <Badge variant="outline" className="text-xs">Unavailable</Badge>
                          )}
                        </div>
                        <p className="text-sm text-muted-foreground line-clamp-1">{item.description}</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-4">
                      <p className="text-lg font-semibold text-card-foreground">{"₹"}{item.price}</p>
                      <div className="flex gap-1">
                        <Button variant="ghost" size="icon">
                          <Edit2 className="w-4 h-4" />
                        </Button>
                        <Button variant="ghost" size="icon" className="text-destructive">
                          <Trash2 className="w-4 h-4" />
                        </Button>
                      </div>
                    </div>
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
