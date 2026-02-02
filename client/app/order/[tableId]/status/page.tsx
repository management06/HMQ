"use client"

import { useState, useEffect, use } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import { Badge } from "@/components/ui/badge"
import { 
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from "@/components/ui/dialog"
import { Textarea } from "@/components/ui/textarea"
import { 
  Clock, 
  ChefHat, 
  UtensilsCrossed, 
  CheckCircle2, 
  ArrowLeft,
  Bell,
  MessageSquare,
  Users,
  Phone,
  RefreshCw,
  AlertCircle,
  ThumbsUp,
  Utensils,
  CircleCheck,
  Send,
  X,
  Plus
} from "lucide-react"
import Link from "next/link"

interface SquadMember {
  id: string
  name: string
  avatar: string
  color: string
  isHost: boolean
}

interface OrderItem {
  id: string
  name: string
  quantity: number
  price: number
  status: "pending" | "preparing" | "ready" | "served"
  addedBy: SquadMember
  confirmedByCustomer?: boolean
}

const memberColors = [
  "bg-primary",
  "bg-blue-500",
  "bg-green-500",
  "bg-purple-500",
]

const squadMembers: SquadMember[] = [
  { id: "user-1", name: "You", avatar: "Y", isHost: true, color: memberColors[0] },
  { id: "user-2", name: "Rahul", avatar: "R", isHost: false, color: memberColors[1] },
  { id: "user-3", name: "Priya", avatar: "P", isHost: false, color: memberColors[2] },
]

const initialOrderItems: OrderItem[] = [
  { id: "1", name: "Butter Chicken", quantity: 2, price: 280, status: "preparing", addedBy: squadMembers[0] },
  { id: "5", name: "Naan", quantity: 4, price: 40, status: "ready", addedBy: squadMembers[0] },
  { id: "3", name: "Dal Makhani", quantity: 1, price: 180, status: "preparing", addedBy: squadMembers[1] },
  { id: "4", name: "Chicken Biryani", quantity: 1, price: 320, status: "pending", addedBy: squadMembers[1] },
  { id: "9", name: "Mango Lassi", quantity: 2, price: 80, status: "ready", addedBy: squadMembers[2] },
  { id: "2", name: "Paneer Tikka", quantity: 1, price: 220, status: "served", addedBy: squadMembers[2], confirmedByCustomer: true },
]

const statusConfig = {
  pending: { label: "In Queue", color: "bg-muted text-muted-foreground", icon: Clock, bgColor: "bg-muted/50" },
  preparing: { label: "Preparing", color: "bg-yellow-500/10 text-yellow-500", icon: ChefHat, bgColor: "bg-yellow-500/5" },
  ready: { label: "Ready", color: "bg-green-500/10 text-green-500", icon: UtensilsCrossed, bgColor: "bg-green-500/5" },
  served: { label: "Served", color: "bg-blue-500/10 text-blue-500", icon: CheckCircle2, bgColor: "bg-blue-500/5" },
}

export default function OrderStatusPage({
  params,
}: {
  params: Promise<{ tableId: string }>
}) {
  const { tableId } = use(params)
  const [orderItems, setOrderItems] = useState(initialOrderItems)
  const [estimatedTime, setEstimatedTime] = useState(15)
  const [isRefreshing, setIsRefreshing] = useState(false)
  const [showIssueDialog, setShowIssueDialog] = useState(false)
  const [selectedIssueItem, setSelectedIssueItem] = useState<OrderItem | null>(null)
  const [issueMessage, setIssueMessage] = useState("")
  const [showCallWaiterDialog, setShowCallWaiterDialog] = useState(false)
  const [callReason, setCallReason] = useState("")
  const [showConfirmReceived, setShowConfirmReceived] = useState(false)
  const [itemToConfirm, setItemToConfirm] = useState<OrderItem | null>(null)

  // Simulate order status updates
  useEffect(() => {
    const interval = setInterval(() => {
      setOrderItems(items => 
        items.map(item => {
          if (item.status === "pending" && Math.random() > 0.7) {
            return { ...item, status: "preparing" }
          }
          if (item.status === "preparing" && Math.random() > 0.8) {
            return { ...item, status: "ready" }
          }
          return item
        })
      )
      setEstimatedTime(prev => Math.max(0, prev - 1))
    }, 5000)
    return () => clearInterval(interval)
  }, [])

  const handleRefresh = () => {
    setIsRefreshing(true)
    setTimeout(() => setIsRefreshing(false), 1000)
  }

  const confirmItemReceived = (item: OrderItem) => {
    setOrderItems(items =>
      items.map(i =>
        i.id === item.id && i.addedBy.id === item.addedBy.id
          ? { ...i, status: "served", confirmedByCustomer: true }
          : i
      )
    )
    setShowConfirmReceived(false)
    setItemToConfirm(null)
  }

  const reportIssue = () => {
    // In a real app, this would send the issue to the backend
    setShowIssueDialog(false)
    setSelectedIssueItem(null)
    setIssueMessage("")
  }

  const callWaiter = () => {
    // In a real app, this would notify the waiter
    setShowCallWaiterDialog(false)
    setCallReason("")
  }

  const overallStatus = orderItems.every(i => i.status === "served")
    ? "served"
    : orderItems.some(i => i.status === "ready")
    ? "ready"
    : orderItems.some(i => i.status === "preparing")
    ? "preparing"
    : "pending"

  const readyCount = orderItems.filter(i => i.status === "ready" || i.status === "served").length
  const totalCount = orderItems.length
  const totalAmount = orderItems.reduce((sum, item) => sum + (item.price * item.quantity), 0)

  // Group items by status
  const itemsByStatus = {
    ready: orderItems.filter(i => i.status === "ready"),
    preparing: orderItems.filter(i => i.status === "preparing"),
    pending: orderItems.filter(i => i.status === "pending"),
    served: orderItems.filter(i => i.status === "served"),
  }

  // Group items by member for the breakdown view
  const itemsByMember = squadMembers.map(member => ({
    member,
    items: orderItems.filter(i => i.addedBy.id === member.id),
    total: orderItems.filter(i => i.addedBy.id === member.id).reduce((sum, i) => sum + (i.price * i.quantity), 0),
  }))

  const renderItemCard = (item: OrderItem, showActions = false) => {
    const config = statusConfig[item.status]
    const StatusIcon = config.icon
    
    return (
      <Card key={`${item.id}-${item.addedBy.id}`} className={`overflow-hidden border-0 ${config.bgColor}`}>
        <CardContent className="p-4">
          <div className="flex items-start gap-3">
            <Avatar className={`w-10 h-10 ${item.addedBy.color} shrink-0`}>
              <AvatarFallback className={`${item.addedBy.color} text-white font-medium`}>
                {item.addedBy.avatar}
              </AvatarFallback>
            </Avatar>
            <div className="flex-1 min-w-0">
              <div className="flex items-start justify-between gap-2">
                <div>
                  <p className="font-semibold text-foreground">{item.quantity}x {item.name}</p>
                  <p className="text-xs text-muted-foreground">by {item.addedBy.name}</p>
                </div>
                <Badge className={`${config.color} shrink-0`}>
                  <StatusIcon className="w-3 h-3 mr-1" />
                  {config.label}
                </Badge>
              </div>
              
              {/* Action buttons for ready items */}
              {showActions && item.status === "ready" && (
                <div className="flex gap-2 mt-3">
                  <Button
                    size="sm"
                    className="flex-1 h-9 rounded-lg gap-1.5"
                    onClick={() => {
                      setItemToConfirm(item)
                      setShowConfirmReceived(true)
                    }}
                  >
                    <ThumbsUp className="w-3.5 h-3.5" />
                    Got it
                  </Button>
                  <Button
                    size="sm"
                    variant="outline"
                    className="h-9 rounded-lg gap-1.5 bg-transparent"
                    onClick={() => {
                      setSelectedIssueItem(item)
                      setShowIssueDialog(true)
                    }}
                  >
                    <AlertCircle className="w-3.5 h-3.5" />
                    Issue
                  </Button>
                </div>
              )}
              
              {/* Confirmed badge for served items */}
              {item.status === "served" && item.confirmedByCustomer && (
                <div className="flex items-center gap-1.5 mt-2 text-xs text-blue-500">
                  <CircleCheck className="w-3.5 h-3.5" />
                  Confirmed received
                </div>
              )}
            </div>
          </div>
        </CardContent>
      </Card>
    )
  }

  return (
    <div className="px-4 py-4 space-y-4 pb-32">
      {/* Header */}
      <div className="flex items-center gap-3">
        <Button variant="ghost" size="icon" className="rounded-full shrink-0" asChild>
          <Link href={`/order/${tableId}`}>
            <ArrowLeft className="w-5 h-5" />
          </Link>
        </Button>
        <div className="flex-1 min-w-0">
          <h1 className="text-xl font-bold text-foreground">Order Status</h1>
          <p className="text-sm text-muted-foreground">Order #1235 | Table {tableId.replace("table-", "")}</p>
        </div>
        <Button 
          variant="outline" 
          size="icon" 
          className="rounded-full bg-transparent shrink-0"
          onClick={handleRefresh}
        >
          <RefreshCw className={`w-4 h-4 ${isRefreshing ? "animate-spin" : ""}`} />
        </Button>
      </div>

      {/* Squad Members Card */}
      <Card className="overflow-hidden">
        <div className="px-4 py-3 bg-primary/5 border-b border-border/50">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Users className="w-4 h-4 text-primary" />
              <span className="font-semibold text-sm text-foreground">Squad Order</span>
            </div>
            <span className="text-xs text-muted-foreground">{squadMembers.length} members</span>
          </div>
        </div>
        <CardContent className="p-4">
          <div className="flex items-center justify-between">
            <div className="flex -space-x-3">
              {squadMembers.map((member) => (
                <Avatar key={member.id} className={`w-10 h-10 border-2 border-card ${member.color}`}>
                  <AvatarFallback className={`${member.color} text-white font-medium`}>
                    {member.avatar}
                  </AvatarFallback>
                </Avatar>
              ))}
            </div>
            <div className="text-right">
              <p className="text-xs text-muted-foreground">Order Total</p>
              <p className="font-bold text-foreground">{"₹"}{totalAmount}</p>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Order Progress Card */}
      <Card className="overflow-hidden">
        <div className={`p-5 ${
          overallStatus === "ready" 
            ? "bg-gradient-to-br from-green-500/10 to-green-500/5" 
            : overallStatus === "preparing"
            ? "bg-gradient-to-br from-yellow-500/10 to-yellow-500/5"
            : overallStatus === "served"
            ? "bg-gradient-to-br from-blue-500/10 to-blue-500/5"
            : "bg-secondary/50"
        }`}>
          <div className="flex items-center justify-between mb-4">
            <div>
              <p className="text-xs text-muted-foreground uppercase tracking-wide">Estimated Time</p>
              <p className="text-3xl font-bold text-foreground mt-1">
                {estimatedTime > 0 ? `${estimatedTime} min` : "Ready!"}
              </p>
            </div>
            <div className={`w-14 h-14 rounded-2xl flex items-center justify-center ${
              overallStatus === "ready" 
                ? "bg-green-500/20" 
                : overallStatus === "preparing"
                ? "bg-yellow-500/20"
                : overallStatus === "served"
                ? "bg-blue-500/20"
                : "bg-muted"
            }`}>
              {overallStatus === "served" ? (
                <CheckCircle2 className="w-7 h-7 text-blue-500" />
              ) : overallStatus === "ready" ? (
                <UtensilsCrossed className="w-7 h-7 text-green-500" />
              ) : overallStatus === "preparing" ? (
                <ChefHat className="w-7 h-7 text-yellow-500" />
              ) : (
                <Clock className="w-7 h-7 text-muted-foreground" />
              )}
            </div>
          </div>
          
          {/* Progress Bar */}
          <div className="space-y-2">
            <div className="flex items-center justify-between text-sm">
              <span className="text-muted-foreground">{readyCount} of {totalCount} items ready</span>
              <span className="font-semibold text-foreground">{Math.round((readyCount / totalCount) * 100)}%</span>
            </div>
            <div className="h-2.5 bg-background/60 rounded-full overflow-hidden">
              <div 
                className="h-full bg-primary rounded-full transition-all duration-500 ease-out"
                style={{ width: `${(readyCount / totalCount) * 100}%` }}
              />
            </div>
          </div>
        </div>
        
        {/* Status Steps */}
        <CardContent className="p-4">
          <div className="flex items-center justify-between">
            {[
              { key: "received", icon: CircleCheck, label: "Received" },
              { key: "preparing", icon: ChefHat, label: "Cooking" },
              { key: "ready", icon: Utensils, label: "Ready" },
            ].map((step, index) => {
              const isActive = 
                (step.key === "received" && overallStatus !== "pending") ||
                (step.key === "preparing" && ["preparing", "ready", "served"].includes(overallStatus)) ||
                (step.key === "ready" && ["ready", "served"].includes(overallStatus))
              
              const StepIcon = step.icon
              
              return (
                <div key={step.key} className="flex items-center flex-1">
                  <div className="flex flex-col items-center gap-1.5">
                    <div className={`w-10 h-10 rounded-full flex items-center justify-center transition-all ${
                      isActive 
                        ? "bg-primary text-primary-foreground shadow-lg shadow-primary/25" 
                        : "bg-muted text-muted-foreground"
                    }`}>
                      <StepIcon className="w-5 h-5" />
                    </div>
                    <span className={`text-xs font-medium ${isActive ? "text-foreground" : "text-muted-foreground"}`}>
                      {step.label}
                    </span>
                  </div>
                  {index < 2 && (
                    <div className={`flex-1 h-1 mx-2 mt-[-20px] rounded-full ${
                      (index === 0 && ["preparing", "ready", "served"].includes(overallStatus)) ||
                      (index === 1 && ["ready", "served"].includes(overallStatus))
                        ? "bg-primary" 
                        : "bg-muted"
                    }`} />
                  )}
                </div>
              )
            })}
          </div>
        </CardContent>
      </Card>

      {/* Items by Status */}
      {itemsByStatus.ready.length > 0 && (
        <div>
          <div className="flex items-center gap-2 mb-3">
            <div className="w-8 h-8 rounded-lg bg-green-500/10 flex items-center justify-center">
              <UtensilsCrossed className="w-4 h-4 text-green-500" />
            </div>
            <div>
              <h2 className="font-semibold text-foreground">Ready to Serve</h2>
              <p className="text-xs text-muted-foreground">Confirm when you receive</p>
            </div>
            <Badge className="ml-auto bg-green-500/10 text-green-500 hover:bg-green-500/20">
              {itemsByStatus.ready.length}
            </Badge>
          </div>
          <div className="space-y-2">
            {itemsByStatus.ready.map((item) => renderItemCard(item, true))}
          </div>
        </div>
      )}

      {itemsByStatus.preparing.length > 0 && (
        <div>
          <div className="flex items-center gap-2 mb-3">
            <div className="w-8 h-8 rounded-lg bg-yellow-500/10 flex items-center justify-center">
              <ChefHat className="w-4 h-4 text-yellow-500" />
            </div>
            <div>
              <h2 className="font-semibold text-foreground">Being Prepared</h2>
              <p className="text-xs text-muted-foreground">Chef is cooking</p>
            </div>
            <Badge className="ml-auto bg-yellow-500/10 text-yellow-500 hover:bg-yellow-500/20">
              {itemsByStatus.preparing.length}
            </Badge>
          </div>
          <div className="space-y-2">
            {itemsByStatus.preparing.map((item) => renderItemCard(item))}
          </div>
        </div>
      )}

      {itemsByStatus.pending.length > 0 && (
        <div>
          <div className="flex items-center gap-2 mb-3">
            <div className="w-8 h-8 rounded-lg bg-muted flex items-center justify-center">
              <Clock className="w-4 h-4 text-muted-foreground" />
            </div>
            <div>
              <h2 className="font-semibold text-foreground">In Queue</h2>
              <p className="text-xs text-muted-foreground">Waiting to be prepared</p>
            </div>
            <Badge variant="secondary" className="ml-auto">
              {itemsByStatus.pending.length}
            </Badge>
          </div>
          <div className="space-y-2">
            {itemsByStatus.pending.map((item) => renderItemCard(item))}
          </div>
        </div>
      )}

      {itemsByStatus.served.length > 0 && (
        <div>
          <div className="flex items-center gap-2 mb-3">
            <div className="w-8 h-8 rounded-lg bg-blue-500/10 flex items-center justify-center">
              <CheckCircle2 className="w-4 h-4 text-blue-500" />
            </div>
            <div>
              <h2 className="font-semibold text-foreground">Served</h2>
              <p className="text-xs text-muted-foreground">Enjoy your meal</p>
            </div>
            <Badge className="ml-auto bg-blue-500/10 text-blue-500 hover:bg-blue-500/20">
              {itemsByStatus.served.length}
            </Badge>
          </div>
          <div className="space-y-2 opacity-70">
            {itemsByStatus.served.map((item) => renderItemCard(item))}
          </div>
        </div>
      )}

      {/* Member Breakdown */}
      <Card className="overflow-hidden">
        <div className="px-4 py-3 bg-secondary/50 border-b border-border/50">
          <h3 className="font-semibold text-foreground">Order Breakdown by Member</h3>
        </div>
        <CardContent className="p-0 divide-y divide-border/50">
          {itemsByMember.map(({ member, items, total }) => (
            <div key={member.id} className="p-4">
              <div className="flex items-center gap-3 mb-3">
                <Avatar className={`w-8 h-8 ${member.color}`}>
                  <AvatarFallback className={`${member.color} text-white text-sm`}>
                    {member.avatar}
                  </AvatarFallback>
                </Avatar>
                <div className="flex-1">
                  <p className="font-medium text-foreground">{member.name}</p>
                  <p className="text-xs text-muted-foreground">{items.length} items</p>
                </div>
                <p className="font-semibold text-foreground">{"₹"}{total}</p>
              </div>
              <div className="space-y-1.5 ml-11">
                {items.map((item) => (
                  <div key={item.id} className="flex items-center justify-between text-sm">
                    <span className="text-muted-foreground">{item.quantity}x {item.name}</span>
                    <div className="flex items-center gap-2">
                      <Badge variant="outline" className="text-[10px] px-1.5 py-0">
                        {statusConfig[item.status].label}
                      </Badge>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </CardContent>
      </Card>

      {/* Fixed Bottom Actions */}
      <div className="fixed bottom-0 left-0 right-0 p-4 bg-gradient-to-t from-background via-background to-transparent pt-8">
        <div className="max-w-lg mx-auto flex gap-3">
          <Button 
            variant="outline" 
            className="flex-1 h-12 rounded-xl bg-transparent gap-2"
            onClick={() => setShowCallWaiterDialog(true)}
          >
            <Bell className="w-4 h-4" />
            Call Waiter
          </Button>
          <Button className="flex-1 h-12 rounded-xl gap-2" asChild>
            <Link href={`/order/${tableId}`}>
              <Plus className="w-4 h-4" />
              Add More Items
            </Link>
          </Button>
        </div>
      </div>

      {/* Confirm Received Dialog */}
      <Dialog open={showConfirmReceived} onOpenChange={setShowConfirmReceived}>
        <DialogContent className="max-w-sm rounded-2xl">
          <DialogHeader>
            <DialogTitle>Confirm Item Received?</DialogTitle>
            <DialogDescription>
              Mark {itemToConfirm?.quantity}x {itemToConfirm?.name} as received. This helps us track your order.
            </DialogDescription>
          </DialogHeader>
          <div className="flex gap-3 mt-4">
            <Button
              variant="outline"
              className="flex-1 bg-transparent"
              onClick={() => setShowConfirmReceived(false)}
            >
              Cancel
            </Button>
            <Button
              className="flex-1"
              onClick={() => itemToConfirm && confirmItemReceived(itemToConfirm)}
            >
              <ThumbsUp className="w-4 h-4 mr-2" />
              Yes, Got It
            </Button>
          </div>
        </DialogContent>
      </Dialog>

      {/* Report Issue Dialog */}
      <Dialog open={showIssueDialog} onOpenChange={setShowIssueDialog}>
        <DialogContent className="max-w-sm rounded-2xl">
          <DialogHeader>
            <DialogTitle>Report an Issue</DialogTitle>
            <DialogDescription>
              {selectedIssueItem && `Issue with ${selectedIssueItem.quantity}x ${selectedIssueItem.name}`}
            </DialogDescription>
          </DialogHeader>
          <div className="space-y-4 mt-2">
            <div className="grid grid-cols-2 gap-2">
              {["Wrong item", "Missing item", "Cold food", "Quality issue"].map((reason) => (
                <Button
                  key={reason}
                  variant="outline"
                  className={`h-auto py-3 bg-transparent ${issueMessage === reason ? "border-primary text-primary" : ""}`}
                  onClick={() => setIssueMessage(reason)}
                >
                  {reason}
                </Button>
              ))}
            </div>
            <Textarea
              placeholder="Add more details (optional)..."
              value={issueMessage}
              onChange={(e) => setIssueMessage(e.target.value)}
              className="min-h-[80px]"
            />
            <div className="flex gap-3">
              <Button
                variant="outline"
                className="flex-1 bg-transparent"
                onClick={() => setShowIssueDialog(false)}
              >
                Cancel
              </Button>
              <Button
                className="flex-1"
                onClick={reportIssue}
                disabled={!issueMessage}
              >
                <Send className="w-4 h-4 mr-2" />
                Report
              </Button>
            </div>
          </div>
        </DialogContent>
      </Dialog>

      {/* Call Waiter Dialog */}
      <Dialog open={showCallWaiterDialog} onOpenChange={setShowCallWaiterDialog}>
        <DialogContent className="max-w-sm rounded-2xl">
          <DialogHeader>
            <DialogTitle>Call Waiter</DialogTitle>
            <DialogDescription>
              A waiter will be notified and come to your table shortly.
            </DialogDescription>
          </DialogHeader>
          <div className="space-y-4 mt-2">
            <div className="grid grid-cols-2 gap-2">
              {["Need assistance", "Bill request", "Extra napkins", "Water refill"].map((reason) => (
                <Button
                  key={reason}
                  variant="outline"
                  className={`h-auto py-3 bg-transparent ${callReason === reason ? "border-primary text-primary" : ""}`}
                  onClick={() => setCallReason(reason)}
                >
                  {reason}
                </Button>
              ))}
            </div>
            <Textarea
              placeholder="Add a note (optional)..."
              value={callReason}
              onChange={(e) => setCallReason(e.target.value)}
              className="min-h-[60px]"
            />
            <Button
              className="w-full h-12"
              onClick={callWaiter}
            >
              <Bell className="w-4 h-4 mr-2" />
              Call Waiter Now
            </Button>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  )
}
