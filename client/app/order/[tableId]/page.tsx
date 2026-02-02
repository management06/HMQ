"use client"

import { useState, use } from "react"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from "@/components/ui/dialog"
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet"
import { 
  Search, 
  Plus, 
  Minus, 
  ShoppingCart, 
  ImageIcon, 
  Users, 
  Check, 
  UserPlus, 
  Crown,
  X
} from "lucide-react"
import Link from "next/link"

interface MenuItem {
  id: string
  name: string
  description: string
  price: number
  category: string
  isVeg: boolean
  image?: string
}

interface SquadMember {
  id: string
  name: string
  avatar: string
  isHost: boolean
  color: string
}

interface CartItem extends MenuItem {
  quantity: number
  addedBy: SquadMember
}

interface Squad {
  id: string
  name: string
  members: SquadMember[]
  code: string
}

const memberColors = [
  "bg-primary",
  "bg-blue-500",
  "bg-green-500",
  "bg-purple-500",
  "bg-pink-500",
  "bg-yellow-500",
]

const categories = ["Starters", "Main Course", "Breads", "Rice", "Desserts", "Beverages"]

const menuItems: MenuItem[] = [
  { id: "1", name: "Butter Chicken", description: "Creamy tomato-based curry with tender chicken pieces", price: 280, category: "Main Course", isVeg: false },
  { id: "2", name: "Paneer Tikka", description: "Grilled cottage cheese marinated in spices", price: 220, category: "Starters", isVeg: true },
  { id: "3", name: "Dal Makhani", description: "Slow-cooked black lentils in rich creamy gravy", price: 180, category: "Main Course", isVeg: true },
  { id: "4", name: "Chicken Biryani", description: "Fragrant basmati rice with spiced chicken", price: 320, category: "Rice", isVeg: false },
  { id: "5", name: "Naan", description: "Soft leavened bread baked in tandoor", price: 40, category: "Breads", isVeg: true },
  { id: "6", name: "Butter Naan", description: "Naan brushed with melted butter", price: 50, category: "Breads", isVeg: true },
  { id: "7", name: "Garlic Naan", description: "Naan topped with garlic and herbs", price: 60, category: "Breads", isVeg: true },
  { id: "8", name: "Gulab Jamun", description: "Deep-fried milk dumplings in sugar syrup", price: 100, category: "Desserts", isVeg: true },
  { id: "9", name: "Mango Lassi", description: "Sweet yogurt drink blended with mango pulp", price: 80, category: "Beverages", isVeg: true },
  { id: "10", name: "Tandoori Chicken", description: "Whole chicken marinated and roasted in clay oven", price: 350, category: "Starters", isVeg: false },
  { id: "11", name: "Veg Biryani", description: "Fragrant basmati rice with mixed vegetables", price: 240, category: "Rice", isVeg: true },
  { id: "12", name: "Raita", description: "Yogurt with cucumber and spices", price: 60, category: "Main Course", isVeg: true },
]

// Mock current user
const currentUser: SquadMember = {
  id: "user-1",
  name: "You",
  avatar: "Y",
  isHost: true,
  color: memberColors[0],
}

// Mock squad data
const mockSquads: Squad[] = [
  {
    id: "squad-1",
    name: "Birthday Dinner",
    code: "ABC123",
    members: [
      { id: "user-2", name: "Rahul", avatar: "R", isHost: true, color: memberColors[1] },
      { id: "user-3", name: "Priya", avatar: "P", isHost: false, color: memberColors[2] },
    ],
  },
  {
    id: "squad-2",
    name: "Office Lunch",
    code: "XYZ789",
    members: [
      { id: "user-4", name: "Amit", avatar: "A", isHost: true, color: memberColors[3] },
    ],
  },
]

export default function CustomerOrderPage({
  params,
}: {
  params: Promise<{ tableId: string }>
}) {
  const { tableId } = use(params)
  const [search, setSearch] = useState("")
  const [activeCategory, setActiveCategory] = useState<string | null>(null)
  const [cart, setCart] = useState<CartItem[]>([])
  const [showSquadModal, setShowSquadModal] = useState(true)
  const [selectedItem, setSelectedItem] = useState<MenuItem | null>(null)
  const [orderMode, setOrderMode] = useState<"solo" | "squad" | null>(null)
  const [showJoinSquad, setShowJoinSquad] = useState(false)
  const [showCreateSquad, setShowCreateSquad] = useState(false)
  const [squadCode, setSquadCode] = useState("")
  const [squadName, setSquadName] = useState("")
  const [userName, setUserName] = useState("")
  const [currentSquad, setCurrentSquad] = useState<Squad | null>(null)
  const [showSquadDetails, setShowSquadDetails] = useState(false)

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

  const addToCart = (item: MenuItem) => {
    const user = currentSquad 
      ? { ...currentUser, name: userName || "You" } 
      : currentUser
    
    setCart(prev => {
      const existing = prev.find(i => i.id === item.id && i.addedBy.id === user.id)
      if (existing) {
        return prev.map(i => 
          (i.id === item.id && i.addedBy.id === user.id) 
            ? { ...i, quantity: i.quantity + 1 } 
            : i
        )
      }
      return [...prev, { ...item, quantity: 1, addedBy: user }]
    })
  }

  const removeFromCart = (itemId: string, userId: string) => {
    setCart(prev => {
      const existing = prev.find(i => i.id === itemId && i.addedBy.id === userId)
      if (existing && existing.quantity > 1) {
        return prev.map(i => 
          (i.id === itemId && i.addedBy.id === userId) 
            ? { ...i, quantity: i.quantity - 1 } 
            : i
        )
      }
      return prev.filter(i => !(i.id === itemId && i.addedBy.id === userId))
    })
  }

  const getCartQuantity = (itemId: string) => {
    return cart.filter(i => i.id === itemId).reduce((sum, i) => sum + i.quantity, 0)
  }

  const getMyCartQuantity = (itemId: string) => {
    const user = currentSquad ? { ...currentUser, name: userName || "You" } : currentUser
    return cart.find(i => i.id === itemId && i.addedBy.id === user.id)?.quantity || 0
  }

  const cartTotal = cart.reduce((sum, item) => sum + item.price * item.quantity, 0)
  const cartCount = cart.reduce((sum, item) => sum + item.quantity, 0)

  const handleOrderSeparately = () => {
    setOrderMode("solo")
    setShowSquadModal(false)
  }

  const handleJoinSquad = () => {
    setShowSquadModal(false)
    setShowJoinSquad(true)
  }

  const handleCreateSquad = () => {
    setShowSquadModal(false)
    setShowCreateSquad(true)
  }

  const joinExistingSquad = (squad: Squad) => {
    const newMember: SquadMember = {
      id: currentUser.id,
      name: userName || "Guest",
      avatar: (userName || "G")[0].toUpperCase(),
      isHost: false,
      color: memberColors[squad.members.length % memberColors.length],
    }
    setCurrentSquad({
      ...squad,
      members: [...squad.members, newMember],
    })
    setOrderMode("squad")
    setShowJoinSquad(false)
  }

  const createNewSquad = () => {
    if (!squadName || !userName) return
    const newSquad: Squad = {
      id: `squad-${Date.now()}`,
      name: squadName,
      code: Math.random().toString(36).substring(2, 8).toUpperCase(),
      members: [{
        id: currentUser.id,
        name: userName,
        avatar: userName[0].toUpperCase(),
        isHost: true,
        color: memberColors[0],
      }],
    }
    setCurrentSquad(newSquad)
    setOrderMode("squad")
    setShowCreateSquad(false)
  }

  // Group cart items by item id to show all members who ordered
  const groupedCartItems = cart.reduce((acc, item) => {
    if (!acc[item.id]) {
      acc[item.id] = {
        ...item,
        orders: [{ member: item.addedBy, quantity: item.quantity }],
        totalQuantity: item.quantity,
      }
    } else {
      acc[item.id].orders.push({ member: item.addedBy, quantity: item.quantity })
      acc[item.id].totalQuantity += item.quantity
    }
    return acc
  }, {} as Record<string, MenuItem & { orders: { member: SquadMember; quantity: number }[]; totalQuantity: number }>)

  return (
    <>
      <div className="px-4 py-4 space-y-4">
        {/* Squad Info Banner */}
        {currentSquad && (
          <button
            type="button"
            onClick={() => setShowSquadDetails(true)}
            className="w-full p-3 rounded-xl bg-primary/10 border border-primary/20 flex items-center justify-between"
          >
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-primary/20 flex items-center justify-center">
                <Users className="w-5 h-5 text-primary" />
              </div>
              <div className="text-left">
                <p className="font-semibold text-foreground">{currentSquad.name}</p>
                <p className="text-xs text-muted-foreground">
                  {currentSquad.members.length} members | Code: {currentSquad.code}
                </p>
              </div>
            </div>
            <div className="flex -space-x-2">
              {currentSquad.members.slice(0, 4).map((member) => (
                <Avatar key={member.id} className={`w-8 h-8 border-2 border-background ${member.color}`}>
                  <AvatarFallback className={`${member.color} text-white text-xs`}>
                    {member.avatar}
                  </AvatarFallback>
                </Avatar>
              ))}
              {currentSquad.members.length > 4 && (
                <div className="w-8 h-8 rounded-full bg-muted border-2 border-background flex items-center justify-center text-xs font-medium">
                  +{currentSquad.members.length - 4}
                </div>
              )}
            </div>
          </button>
        )}

        {/* Search */}
        <div className="relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
          <Input
            type="search"
            placeholder="Search dishes..."
            className="pl-9 h-12 rounded-xl bg-secondary border-0"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>

        {/* Categories */}
        <div className="flex gap-2 overflow-x-auto pb-2 -mx-4 px-4 scrollbar-hide">
          <button
            type="button"
            onClick={() => setActiveCategory(null)}
            className={`px-4 py-2 rounded-full text-sm font-medium whitespace-nowrap transition-all ${
              !activeCategory 
                ? "bg-primary text-primary-foreground shadow-lg shadow-primary/25" 
                : "bg-secondary text-secondary-foreground hover:bg-secondary/80"
            }`}
          >
            All
          </button>
          {categories.map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setActiveCategory(cat)}
              className={`px-4 py-2 rounded-full text-sm font-medium whitespace-nowrap transition-all ${
                activeCategory === cat 
                  ? "bg-primary text-primary-foreground shadow-lg shadow-primary/25" 
                  : "bg-secondary text-secondary-foreground hover:bg-secondary/80"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Menu Items */}
        <div className="space-y-6">
          {Object.entries(groupedItems).map(([category, items]) => (
            <div key={category}>
              <h2 className="text-lg font-bold text-foreground mb-3">{category}</h2>
              <div className="space-y-3">
                {items.map((item) => {
                  const totalQty = getCartQuantity(item.id)
                  const myQty = getMyCartQuantity(item.id)
                  const itemOrders = cart.filter(c => c.id === item.id)
                  
                  return (
                    <div
                      key={item.id}
                      className="flex gap-3 p-3 rounded-2xl bg-card border border-border hover:border-primary/30 transition-colors cursor-pointer"
                      onClick={() => setSelectedItem(item)}
                      onKeyDown={(e) => e.key === "Enter" && setSelectedItem(item)}
                      role="button"
                      tabIndex={0}
                    >
                      <div className="w-24 h-24 rounded-xl bg-gradient-to-br from-secondary to-muted flex items-center justify-center shrink-0 relative overflow-hidden">
                        <ImageIcon className="w-8 h-8 text-muted-foreground" />
                        {totalQty > 0 && (
                          <div className="absolute top-1 right-1 w-6 h-6 rounded-full bg-primary text-primary-foreground text-xs font-bold flex items-center justify-center">
                            {totalQty}
                          </div>
                        )}
                      </div>
                      <div className="flex-1 min-w-0 flex flex-col">
                        <div className="flex items-start justify-between gap-2">
                          <div className="flex-1 min-w-0">
                            <div className="flex items-center gap-2">
                              <span className={`w-4 h-4 rounded border-2 flex items-center justify-center ${
                                item.isVeg ? "border-green-500" : "border-red-500"
                              }`}>
                                <span className={`w-2 h-2 rounded-full ${
                                  item.isVeg ? "bg-green-500" : "bg-red-500"
                                }`} />
                              </span>
                              <p className="font-semibold text-card-foreground truncate">{item.name}</p>
                            </div>
                            <p className="text-xs text-muted-foreground line-clamp-2 mt-1">{item.description}</p>
                          </div>
                        </div>
                        
                        {/* Show who ordered this item in squad mode */}
                        {currentSquad && itemOrders.length > 0 && (
                          <div className="flex items-center gap-1 mt-2">
                            <div className="flex -space-x-1.5">
                              {itemOrders.slice(0, 3).map((order, idx) => (
                                <Avatar key={`${order.addedBy.id}-${idx}`} className={`w-5 h-5 border border-card ${order.addedBy.color}`}>
                                  <AvatarFallback className={`${order.addedBy.color} text-white text-[10px]`}>
                                    {order.addedBy.avatar}
                                  </AvatarFallback>
                                </Avatar>
                              ))}
                            </div>
                            <span className="text-[10px] text-muted-foreground ml-1">
                              {itemOrders.map(o => o.addedBy.name).slice(0, 2).join(", ")}
                              {itemOrders.length > 2 && ` +${itemOrders.length - 2}`}
                            </span>
                          </div>
                        )}
                        
                        <div className="flex items-center justify-between mt-auto pt-2">
                          <p className="font-bold text-lg text-card-foreground">{"₹"}{item.price}</p>
                          {myQty > 0 ? (
                            <div className="flex items-center gap-1">
                              <Button
                                size="icon"
                                variant="outline"
                                className="w-8 h-8 rounded-full bg-transparent"
                                onClick={(e) => { 
                                  e.stopPropagation()
                                  const user = currentSquad ? { ...currentUser, name: userName || "You" } : currentUser
                                  removeFromCart(item.id, user.id) 
                                }}
                              >
                                <Minus className="w-3 h-3" />
                              </Button>
                              <span className="w-8 text-center font-bold text-sm">{myQty}</span>
                              <Button
                                size="icon"
                                className="w-8 h-8 rounded-full"
                                onClick={(e) => { e.stopPropagation(); addToCart(item) }}
                              >
                                <Plus className="w-3 h-3" />
                              </Button>
                            </div>
                          ) : (
                            <Button
                              size="sm"
                              className="rounded-full h-8 px-4"
                              onClick={(e) => { e.stopPropagation(); addToCart(item) }}
                            >
                              <Plus className="w-3 h-3 mr-1" />
                              Add
                            </Button>
                          )}
                        </div>
                      </div>
                    </div>
                  )
                })}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Floating Cart Button */}
      {cartCount > 0 && (
        <div className="fixed bottom-0 left-0 right-0 p-4 bg-gradient-to-t from-background via-background to-transparent pt-8">
          <div className="max-w-lg mx-auto">
            <Sheet>
              <SheetTrigger asChild>
                <Button className="w-full h-14 text-base rounded-2xl shadow-xl shadow-primary/20">
                  <ShoppingCart className="w-5 h-5 mr-2" />
                  <span>View Cart</span>
                  <Badge variant="secondary" className="ml-2 bg-primary-foreground/20 text-primary-foreground">
                    {cartCount}
                  </Badge>
                  <span className="ml-auto font-bold">{"₹"}{cartTotal}</span>
                </Button>
              </SheetTrigger>
              <SheetContent side="bottom" className="h-[85vh] rounded-t-3xl px-0">
                <SheetHeader className="px-4 pb-4 border-b border-border">
                  <SheetTitle className="text-left">Your Cart</SheetTitle>
                  {currentSquad && (
                    <p className="text-sm text-muted-foreground text-left">
                      {currentSquad.members.length} people ordering together
                    </p>
                  )}
                </SheetHeader>
                <div className="flex flex-col h-[calc(100%-80px)]">
                  <div className="flex-1 overflow-y-auto px-4 py-4 space-y-3">
                    {Object.values(groupedCartItems).map((item) => (
                      <div key={item.id} className="p-4 rounded-2xl bg-secondary">
                        <div className="flex items-start justify-between mb-2">
                          <div className="flex-1">
                            <div className="flex items-center gap-2">
                              <span className={`w-3 h-3 rounded border ${
                                item.isVeg ? "border-green-500 bg-green-500/20" : "border-red-500 bg-red-500/20"
                              }`}>
                                <span className={`block w-1.5 h-1.5 rounded-full m-0.5 ${
                                  item.isVeg ? "bg-green-500" : "bg-red-500"
                                }`} />
                              </span>
                              <p className="font-semibold text-foreground">{item.name}</p>
                            </div>
                            <p className="text-sm text-muted-foreground">{"₹"}{item.price} each</p>
                          </div>
                          <p className="font-bold text-foreground">{"₹"}{item.price * item.totalQuantity}</p>
                        </div>
                        
                        {/* Individual orders breakdown */}
                        <div className="space-y-2 mt-3">
                          {item.orders.map((order, idx) => (
                            <div key={`${order.member.id}-${idx}`} className="flex items-center justify-between py-2 px-3 rounded-xl bg-background/50">
                              <div className="flex items-center gap-2">
                                <Avatar className={`w-6 h-6 ${order.member.color}`}>
                                  <AvatarFallback className={`${order.member.color} text-white text-xs`}>
                                    {order.member.avatar}
                                  </AvatarFallback>
                                </Avatar>
                                <span className="text-sm font-medium">{order.member.name}</span>
                                {order.member.isHost && (
                                  <Crown className="w-3 h-3 text-yellow-500" />
                                )}
                              </div>
                              <div className="flex items-center gap-2">
                                {order.member.id === currentUser.id && (
                                  <>
                                    <Button
                                      size="icon"
                                      variant="ghost"
                                      className="w-7 h-7"
                                      onClick={() => removeFromCart(item.id, order.member.id)}
                                    >
                                      <Minus className="w-3 h-3" />
                                    </Button>
                                  </>
                                )}
                                <span className="w-6 text-center font-medium text-sm">{order.quantity}</span>
                                {order.member.id === currentUser.id && (
                                  <Button
                                    size="icon"
                                    variant="ghost"
                                    className="w-7 h-7"
                                    onClick={() => addToCart(item)}
                                  >
                                    <Plus className="w-3 h-3" />
                                  </Button>
                                )}
                              </div>
                            </div>
                          ))}
                        </div>
                      </div>
                    ))}
                  </div>
                  <div className="border-t border-border p-4 space-y-4 bg-background">
                    <div className="flex items-center justify-between text-lg font-bold">
                      <span>Total</span>
                      <span>{"₹"}{cartTotal}</span>
                    </div>
                    <Button className="w-full h-14 text-base rounded-2xl" asChild>
                      <Link href={`/order/${tableId}/checkout`}>
                        Proceed to Checkout
                      </Link>
                    </Button>
                  </div>
                </div>
              </SheetContent>
            </Sheet>
          </div>
        </div>
      )}

      {/* Initial Mode Selection Modal */}
      <Dialog open={showSquadModal} onOpenChange={setShowSquadModal}>
        <DialogContent className="sm:max-w-sm mx-4">
          <DialogHeader>
            <DialogTitle className="text-center text-xl">How would you like to order?</DialogTitle>
            <DialogDescription className="text-center">
              Order alone or share a cart with friends
            </DialogDescription>
          </DialogHeader>
          <div className="space-y-3 pt-4">
            <button
              type="button"
              className="w-full p-4 rounded-2xl border-2 border-border hover:border-primary/50 bg-card transition-all flex items-center gap-4"
              onClick={handleOrderSeparately}
            >
              <div className="w-12 h-12 rounded-full bg-secondary flex items-center justify-center">
                <ShoppingCart className="w-6 h-6 text-foreground" />
              </div>
              <div className="text-left flex-1">
                <p className="font-semibold text-foreground">Order Separately</p>
                <p className="text-sm text-muted-foreground">Place your own individual order</p>
              </div>
            </button>
            <button
              type="button"
              className="w-full p-4 rounded-2xl border-2 border-primary bg-primary/5 hover:bg-primary/10 transition-all flex items-center gap-4"
              onClick={handleJoinSquad}
            >
              <div className="w-12 h-12 rounded-full bg-primary/20 flex items-center justify-center">
                <Users className="w-6 h-6 text-primary" />
              </div>
              <div className="text-left flex-1">
                <p className="font-semibold text-foreground">Join a Squad</p>
                <p className="text-sm text-muted-foreground">Order together and split the bill</p>
              </div>
            </button>
            <button
              type="button"
              className="w-full p-4 rounded-2xl border-2 border-border hover:border-primary/50 bg-card transition-all flex items-center gap-4"
              onClick={handleCreateSquad}
            >
              <div className="w-12 h-12 rounded-full bg-secondary flex items-center justify-center">
                <UserPlus className="w-6 h-6 text-foreground" />
              </div>
              <div className="text-left flex-1">
                <p className="font-semibold text-foreground">Create a Squad</p>
                <p className="text-sm text-muted-foreground">Start a group order for your table</p>
              </div>
            </button>
          </div>
        </DialogContent>
      </Dialog>

      {/* Join Squad Modal */}
      <Dialog open={showJoinSquad} onOpenChange={setShowJoinSquad}>
        <DialogContent className="sm:max-w-sm mx-4">
          <DialogHeader>
            <DialogTitle>Join a Squad</DialogTitle>
            <DialogDescription>
              Enter your name and pick a squad to join
            </DialogDescription>
          </DialogHeader>
          <div className="space-y-4 pt-4">
            <div>
              <label htmlFor="userName" className="text-sm font-medium text-foreground">Your Name</label>
              <Input
                id="userName"
                placeholder="Enter your name"
                value={userName}
                onChange={(e) => setUserName(e.target.value)}
                className="mt-1.5 h-12 rounded-xl"
              />
            </div>
            <div className="space-y-2">
              <p className="text-sm font-medium text-foreground">Active Squads at this table</p>
              {mockSquads.map((squad) => (
                <button
                  key={squad.id}
                  type="button"
                  onClick={() => joinExistingSquad(squad)}
                  disabled={!userName}
                  className="w-full p-4 rounded-xl bg-secondary hover:bg-secondary/80 transition-colors text-left disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="font-semibold text-foreground">{squad.name}</p>
                      <p className="text-xs text-muted-foreground">
                        {squad.members.length} members
                      </p>
                    </div>
                    <div className="flex -space-x-2">
                      {squad.members.map((member) => (
                        <Avatar key={member.id} className={`w-8 h-8 border-2 border-secondary ${member.color}`}>
                          <AvatarFallback className={`${member.color} text-white text-xs`}>
                            {member.avatar}
                          </AvatarFallback>
                        </Avatar>
                      ))}
                    </div>
                  </div>
                </button>
              ))}
            </div>
            <div className="relative">
              <div className="absolute inset-0 flex items-center">
                <span className="w-full border-t border-border" />
              </div>
              <div className="relative flex justify-center text-xs">
                <span className="bg-background px-2 text-muted-foreground">or enter code</span>
              </div>
            </div>
            <Input
              placeholder="Enter squad code"
              value={squadCode}
              onChange={(e) => setSquadCode(e.target.value.toUpperCase())}
              className="h-12 rounded-xl text-center font-mono text-lg tracking-widest"
              maxLength={6}
            />
          </div>
        </DialogContent>
      </Dialog>

      {/* Create Squad Modal */}
      <Dialog open={showCreateSquad} onOpenChange={setShowCreateSquad}>
        <DialogContent className="sm:max-w-sm mx-4">
          <DialogHeader>
            <DialogTitle>Create a Squad</DialogTitle>
            <DialogDescription>
              Start a group order and invite others
            </DialogDescription>
          </DialogHeader>
          <div className="space-y-4 pt-4">
            <div>
              <label htmlFor="yourName" className="text-sm font-medium text-foreground">Your Name</label>
              <Input
                id="yourName"
                placeholder="Enter your name"
                value={userName}
                onChange={(e) => setUserName(e.target.value)}
                className="mt-1.5 h-12 rounded-xl"
              />
            </div>
            <div>
              <label htmlFor="squadName" className="text-sm font-medium text-foreground">Squad Name</label>
              <Input
                id="squadName"
                placeholder="e.g., Birthday Dinner, Office Lunch"
                value={squadName}
                onChange={(e) => setSquadName(e.target.value)}
                className="mt-1.5 h-12 rounded-xl"
              />
            </div>
            <Button 
              className="w-full h-12 rounded-xl" 
              onClick={createNewSquad}
              disabled={!userName || !squadName}
            >
              Create Squad
            </Button>
          </div>
        </DialogContent>
      </Dialog>

      {/* Squad Details Modal */}
      <Dialog open={showSquadDetails} onOpenChange={setShowSquadDetails}>
        <DialogContent className="sm:max-w-sm mx-4">
          <DialogHeader>
            <DialogTitle className="flex items-center gap-2">
              <Users className="w-5 h-5 text-primary" />
              {currentSquad?.name}
            </DialogTitle>
            <DialogDescription>
              Share the code with friends to join
            </DialogDescription>
          </DialogHeader>
          {currentSquad && (
            <div className="space-y-4 pt-4">
              <div className="p-4 rounded-xl bg-primary/10 border border-primary/20 text-center">
                <p className="text-xs text-muted-foreground mb-1">Squad Code</p>
                <p className="text-3xl font-bold font-mono tracking-widest text-primary">{currentSquad.code}</p>
              </div>
              <div>
                <p className="text-sm font-medium text-foreground mb-2">
                  Members ({currentSquad.members.length})
                </p>
                <div className="space-y-2">
                  {currentSquad.members.map((member) => (
                    <div key={member.id} className="flex items-center gap-3 p-3 rounded-xl bg-secondary">
                      <Avatar className={`w-10 h-10 ${member.color}`}>
                        <AvatarFallback className={`${member.color} text-white`}>
                          {member.avatar}
                        </AvatarFallback>
                      </Avatar>
                      <div className="flex-1">
                        <p className="font-medium text-foreground">{member.name}</p>
                        {member.isHost && (
                          <p className="text-xs text-muted-foreground flex items-center gap-1">
                            <Crown className="w-3 h-3 text-yellow-500" />
                            Host
                          </p>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}
        </DialogContent>
      </Dialog>

      {/* Item Detail Modal */}
      <Dialog open={!!selectedItem} onOpenChange={() => setSelectedItem(null)}>
        <DialogContent className="sm:max-w-sm mx-4 p-0 overflow-hidden">
          {selectedItem && (
            <>
              <div className="w-full h-56 bg-gradient-to-br from-secondary to-muted flex items-center justify-center relative">
                <ImageIcon className="w-20 h-20 text-muted-foreground" />
                <Button 
                  size="icon" 
                  variant="ghost" 
                  className="absolute top-2 right-2 bg-background/80 backdrop-blur rounded-full"
                  onClick={() => setSelectedItem(null)}
                >
                  <X className="w-4 h-4" />
                </Button>
              </div>
              <div className="p-4 space-y-4">
                <div>
                  <div className="flex items-center gap-2 mb-1">
                    <span className={`w-4 h-4 rounded border-2 flex items-center justify-center ${
                      selectedItem.isVeg ? "border-green-500" : "border-red-500"
                    }`}>
                      <span className={`w-2 h-2 rounded-full ${
                        selectedItem.isVeg ? "bg-green-500" : "bg-red-500"
                      }`} />
                    </span>
                    <h3 className="text-xl font-bold text-foreground">{selectedItem.name}</h3>
                  </div>
                  <p className="text-muted-foreground">{selectedItem.description}</p>
                </div>
                <p className="text-3xl font-bold text-foreground">{"₹"}{selectedItem.price}</p>
                
                {/* Show who ordered in squad mode */}
                {currentSquad && cart.filter(c => c.id === selectedItem.id).length > 0 && (
                  <div className="p-3 rounded-xl bg-secondary">
                    <p className="text-xs text-muted-foreground mb-2">Ordered by</p>
                    <div className="flex flex-wrap gap-2">
                      {cart.filter(c => c.id === selectedItem.id).map((order, idx) => (
                        <div key={`${order.addedBy.id}-${idx}`} className="flex items-center gap-1.5 px-2 py-1 rounded-full bg-background">
                          <Avatar className={`w-5 h-5 ${order.addedBy.color}`}>
                            <AvatarFallback className={`${order.addedBy.color} text-white text-[10px]`}>
                              {order.addedBy.avatar}
                            </AvatarFallback>
                          </Avatar>
                          <span className="text-xs font-medium">{order.addedBy.name}</span>
                          <span className="text-xs text-muted-foreground">x{order.quantity}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
                
                <div className="flex items-center gap-3 pt-2">
                  {getMyCartQuantity(selectedItem.id) > 0 ? (
                    <div className="flex items-center justify-between w-full gap-4">
                      <div className="flex items-center gap-2">
                        <Button
                          size="icon"
                          variant="outline"
                          className="w-10 h-10 rounded-full bg-transparent"
                          onClick={() => {
                            const user = currentSquad ? { ...currentUser, name: userName || "You" } : currentUser
                            removeFromCart(selectedItem.id, user.id)
                          }}
                        >
                          <Minus className="w-4 h-4" />
                        </Button>
                        <span className="text-xl font-bold w-8 text-center">{getMyCartQuantity(selectedItem.id)}</span>
                        <Button
                          size="icon"
                          className="w-10 h-10 rounded-full"
                          onClick={() => addToCart(selectedItem)}
                        >
                          <Plus className="w-4 h-4" />
                        </Button>
                      </div>
                      <Button className="flex-1 h-12 rounded-xl" onClick={() => setSelectedItem(null)}>
                        <Check className="w-4 h-4 mr-2" />
                        Done
                      </Button>
                    </div>
                  ) : (
                    <Button 
                      className="w-full h-12 rounded-xl" 
                      onClick={() => { addToCart(selectedItem); setSelectedItem(null) }}
                    >
                      <Plus className="w-4 h-4 mr-2" />
                      Add to Cart - {"₹"}{selectedItem.price}
                    </Button>
                  )}
                </div>
              </div>
            </>
          )}
        </DialogContent>
      </Dialog>
    </>
  )
}
