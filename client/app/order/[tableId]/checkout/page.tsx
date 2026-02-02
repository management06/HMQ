"use client"

import { useState, use } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import { Switch } from "@/components/ui/switch"
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from "@/components/ui/dialog"
import { 
  ArrowLeft, 
  CreditCard, 
  Wallet, 
  Clock, 
  CheckCircle2, 
  Users, 
  IndianRupee,
  Crown,
  Split,
  Receipt
} from "lucide-react"
import Link from "next/link"

interface SquadMember {
  id: string
  name: string
  avatar: string
  isHost: boolean
  color: string
  total: number
}

interface CartItem {
  id: string
  name: string
  price: number
  quantity: number
  addedBy: SquadMember
}

const memberColors = [
  "bg-primary",
  "bg-blue-500",
  "bg-green-500",
  "bg-purple-500",
]

// Mock squad with cart data
const squadMembers: SquadMember[] = [
  { id: "user-1", name: "You", avatar: "Y", isHost: true, color: memberColors[0], total: 720 },
  { id: "user-2", name: "Rahul", avatar: "R", isHost: false, color: memberColors[1], total: 520 },
  { id: "user-3", name: "Priya", avatar: "P", isHost: false, color: memberColors[2], total: 380 },
]

const cartItems: CartItem[] = [
  { id: "1", name: "Butter Chicken", price: 280, quantity: 2, addedBy: squadMembers[0] },
  { id: "5", name: "Naan", price: 40, quantity: 4, addedBy: squadMembers[0] },
  { id: "3", name: "Dal Makhani", price: 180, quantity: 1, addedBy: squadMembers[1] },
  { id: "4", name: "Chicken Biryani", price: 320, quantity: 1, addedBy: squadMembers[1] },
  { id: "9", name: "Mango Lassi", price: 80, quantity: 2, addedBy: squadMembers[2] },
  { id: "2", name: "Paneer Tikka", price: 220, quantity: 1, addedBy: squadMembers[2] },
]

export default function CheckoutPage({
  params,
}: {
  params: Promise<{ tableId: string }>
}) {
  const { tableId } = use(params)
  const [paymentMethod, setPaymentMethod] = useState<string>("pay-later")
  const [showSuccess, setShowSuccess] = useState(false)
  const [showSplitBill, setShowSplitBill] = useState(false)
  const [splitEqually, setSplitEqually] = useState(true)
  const [splitCount, setSplitCount] = useState(3)

  const subtotal = cartItems.reduce((sum, item) => sum + item.price * item.quantity, 0)
  const tax = Math.round(subtotal * 0.05)
  const total = subtotal + tax

  // Group items by member
  const itemsByMember = cartItems.reduce((acc, item) => {
    if (!acc[item.addedBy.id]) {
      acc[item.addedBy.id] = {
        member: item.addedBy,
        items: [],
        subtotal: 0,
      }
    }
    acc[item.addedBy.id].items.push(item)
    acc[item.addedBy.id].subtotal += item.price * item.quantity
    return acc
  }, {} as Record<string, { member: SquadMember; items: CartItem[]; subtotal: number }>)

  const handlePlaceOrder = () => {
    setShowSuccess(true)
  }

  const equalSplitAmount = Math.ceil(total / splitCount)

  return (
    <>
      <div className="px-4 py-4 space-y-4 pb-32">
        {/* Header */}
        <div className="flex items-center gap-3">
          <Button variant="ghost" size="icon" className="rounded-full" asChild>
            <Link href={`/order/${tableId}`}>
              <ArrowLeft className="w-5 h-5" />
            </Link>
          </Button>
          <div>
            <h1 className="text-xl font-bold text-foreground">Checkout</h1>
            <p className="text-sm text-muted-foreground">Review your squad order</p>
          </div>
        </div>

        {/* Squad Members Summary */}
        <Card className="overflow-hidden">
          <div className="px-4 py-3 bg-primary/5 border-b border-border">
            <div className="flex items-center gap-2">
              <Users className="w-4 h-4 text-primary" />
              <span className="font-semibold text-sm text-foreground">Squad Order</span>
              <span className="text-xs text-muted-foreground ml-auto">{squadMembers.length} members</span>
            </div>
          </div>
          <CardContent className="p-4">
            <div className="flex -space-x-3 mb-4">
              {squadMembers.map((member) => (
                <Avatar key={member.id} className={`w-12 h-12 border-3 border-card ${member.color} ring-2 ring-card`}>
                  <AvatarFallback className={`${member.color} text-white font-semibold`}>
                    {member.avatar}
                  </AvatarFallback>
                </Avatar>
              ))}
            </div>
            <div className="space-y-2">
              {squadMembers.map((member) => {
                const memberData = itemsByMember[member.id]
                if (!memberData) return null
                return (
                  <div key={member.id} className="flex items-center justify-between py-2 px-3 rounded-xl bg-secondary/50">
                    <div className="flex items-center gap-2">
                      <Avatar className={`w-6 h-6 ${member.color}`}>
                        <AvatarFallback className={`${member.color} text-white text-xs`}>
                          {member.avatar}
                        </AvatarFallback>
                      </Avatar>
                      <span className="text-sm font-medium text-foreground">{member.name}</span>
                      {member.isHost && <Crown className="w-3 h-3 text-yellow-500" />}
                    </div>
                    <span className="font-semibold text-foreground">{"₹"}{memberData.subtotal}</span>
                  </div>
                )
              })}
            </div>
          </CardContent>
        </Card>

        {/* Order Summary by Member */}
        <Card>
          <CardContent className="p-4">
            <h2 className="font-semibold text-foreground mb-4 flex items-center gap-2">
              <Receipt className="w-4 h-4 text-primary" />
              Order Details
            </h2>
            <div className="space-y-4">
              {Object.values(itemsByMember).map(({ member, items, subtotal: memberSubtotal }) => (
                <div key={member.id} className="space-y-2">
                  <div className="flex items-center gap-2 pb-1 border-b border-border/50">
                    <Avatar className={`w-5 h-5 ${member.color}`}>
                      <AvatarFallback className={`${member.color} text-white text-[10px]`}>
                        {member.avatar}
                      </AvatarFallback>
                    </Avatar>
                    <span className="text-sm font-medium text-foreground">{member.name}{"'"}s items</span>
                    <span className="text-xs text-muted-foreground ml-auto">{"₹"}{memberSubtotal}</span>
                  </div>
                  {items.map((item) => (
                    <div key={item.id} className="flex items-center justify-between text-sm pl-7">
                      <span className="text-muted-foreground">
                        {item.quantity}x {item.name}
                      </span>
                      <span className="text-foreground">{"₹"}{item.price * item.quantity}</span>
                    </div>
                  ))}
                </div>
              ))}
            </div>
            <div className="border-t border-border mt-4 pt-4 space-y-2">
              <div className="flex items-center justify-between text-sm">
                <span className="text-muted-foreground">Subtotal</span>
                <span className="text-foreground">{"₹"}{subtotal}</span>
              </div>
              <div className="flex items-center justify-between text-sm">
                <span className="text-muted-foreground">GST (5%)</span>
                <span className="text-foreground">{"₹"}{tax}</span>
              </div>
              <div className="flex items-center justify-between font-bold text-lg pt-2 border-t border-border">
                <span className="text-foreground">Total</span>
                <span className="text-primary">{"₹"}{total}</span>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Special Instructions */}
        <Card>
          <CardContent className="p-4">
            <h2 className="font-semibold text-foreground mb-3">Special Instructions</h2>
            <Textarea
              placeholder="Any allergies or special requests? Let us know..."
              className="resize-none rounded-xl bg-secondary border-0 min-h-[80px]"
            />
          </CardContent>
        </Card>

        {/* Split Bill Option */}
        <Card className="overflow-hidden">
          <button
            type="button"
            className="w-full px-4 py-4 flex items-center justify-between hover:bg-secondary/50 transition-colors"
            onClick={() => setShowSplitBill(true)}
          >
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center">
                <Split className="w-5 h-5 text-primary" />
              </div>
              <div className="text-left">
                <p className="font-semibold text-foreground">Split Bill</p>
                <p className="text-sm text-muted-foreground">Divide payment among squad</p>
              </div>
            </div>
            <ArrowLeft className="w-5 h-5 text-muted-foreground rotate-180" />
          </button>
        </Card>

        {/* Payment Method */}
        <Card>
          <CardContent className="p-4">
            <h2 className="font-semibold text-foreground mb-4">Payment Method</h2>
            <RadioGroup value={paymentMethod} onValueChange={setPaymentMethod} className="space-y-2">
              <label
                htmlFor="pay-later"
                className={`flex items-center space-x-3 p-4 rounded-xl cursor-pointer transition-all ${
                  paymentMethod === "pay-later" 
                    ? "bg-primary/10 border-2 border-primary" 
                    : "bg-secondary border-2 border-transparent"
                }`}
              >
                <RadioGroupItem value="pay-later" id="pay-later" className="sr-only" />
                <Clock className={`w-5 h-5 ${paymentMethod === "pay-later" ? "text-primary" : "text-muted-foreground"}`} />
                <div className="flex-1">
                  <p className="font-medium text-foreground">Pay Later</p>
                  <p className="text-xs text-muted-foreground">Pay at the counter after your meal</p>
                </div>
                {paymentMethod === "pay-later" && (
                  <CheckCircle2 className="w-5 h-5 text-primary" />
                )}
              </label>
              
              <label
                htmlFor="upi"
                className={`flex items-center space-x-3 p-4 rounded-xl cursor-pointer transition-all ${
                  paymentMethod === "upi" 
                    ? "bg-primary/10 border-2 border-primary" 
                    : "bg-secondary border-2 border-transparent"
                }`}
              >
                <RadioGroupItem value="upi" id="upi" className="sr-only" />
                <IndianRupee className={`w-5 h-5 ${paymentMethod === "upi" ? "text-primary" : "text-muted-foreground"}`} />
                <div className="flex-1">
                  <p className="font-medium text-foreground">UPI</p>
                  <p className="text-xs text-muted-foreground">Pay using any UPI app</p>
                </div>
                {paymentMethod === "upi" && (
                  <CheckCircle2 className="w-5 h-5 text-primary" />
                )}
              </label>
              
              <label
                htmlFor="card"
                className={`flex items-center space-x-3 p-4 rounded-xl cursor-pointer transition-all ${
                  paymentMethod === "card" 
                    ? "bg-primary/10 border-2 border-primary" 
                    : "bg-secondary border-2 border-transparent"
                }`}
              >
                <RadioGroupItem value="card" id="card" className="sr-only" />
                <CreditCard className={`w-5 h-5 ${paymentMethod === "card" ? "text-primary" : "text-muted-foreground"}`} />
                <div className="flex-1">
                  <p className="font-medium text-foreground">Card</p>
                  <p className="text-xs text-muted-foreground">Credit or Debit card</p>
                </div>
                {paymentMethod === "card" && (
                  <CheckCircle2 className="w-5 h-5 text-primary" />
                )}
              </label>
              
              <label
                htmlFor="wallet"
                className={`flex items-center space-x-3 p-4 rounded-xl cursor-pointer transition-all ${
                  paymentMethod === "wallet" 
                    ? "bg-primary/10 border-2 border-primary" 
                    : "bg-secondary border-2 border-transparent"
                }`}
              >
                <RadioGroupItem value="wallet" id="wallet" className="sr-only" />
                <Wallet className={`w-5 h-5 ${paymentMethod === "wallet" ? "text-primary" : "text-muted-foreground"}`} />
                <div className="flex-1">
                  <p className="font-medium text-foreground">Digital Wallet</p>
                  <p className="text-xs text-muted-foreground">Paytm, PhonePe, etc.</p>
                </div>
                {paymentMethod === "wallet" && (
                  <CheckCircle2 className="w-5 h-5 text-primary" />
                )}
              </label>
            </RadioGroup>
          </CardContent>
        </Card>

        {/* Contact */}
        <Card>
          <CardContent className="p-4">
            <h2 className="font-semibold text-foreground mb-3">Contact (Optional)</h2>
            <div className="space-y-3">
              <div>
                <Label htmlFor="name" className="text-sm text-muted-foreground">Name</Label>
                <Input id="name" placeholder="Your name" className="mt-1.5 h-12 rounded-xl bg-secondary border-0" />
              </div>
              <div>
                <Label htmlFor="phone" className="text-sm text-muted-foreground">Phone Number</Label>
                <Input id="phone" type="tel" placeholder="For order updates" className="mt-1.5 h-12 rounded-xl bg-secondary border-0" />
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Fixed Bottom CTA */}
      <div className="fixed bottom-0 left-0 right-0 p-4 bg-gradient-to-t from-background via-background to-transparent pt-8">
        <div className="max-w-lg mx-auto">
          <Button className="w-full h-14 text-base rounded-2xl shadow-xl shadow-primary/20" onClick={handlePlaceOrder}>
            Place Order - {"₹"}{total}
          </Button>
        </div>
      </div>

      {/* Success Modal */}
      <Dialog open={showSuccess} onOpenChange={setShowSuccess}>
        <DialogContent className="sm:max-w-sm mx-4 text-center p-0 overflow-hidden">
          <div className="bg-green-500/10 p-8">
            <div className="w-20 h-20 rounded-full bg-green-500/20 flex items-center justify-center mx-auto">
              <CheckCircle2 className="w-10 h-10 text-green-500" />
            </div>
          </div>
          <div className="p-6 space-y-4">
            <div>
              <DialogTitle className="text-xl mb-1">Order Placed!</DialogTitle>
              <DialogDescription>
                Your order has been sent to the kitchen
              </DialogDescription>
            </div>
            <div className="p-4 rounded-2xl bg-secondary">
              <p className="text-xs text-muted-foreground mb-1">Order Number</p>
              <p className="text-3xl font-bold text-foreground">#1235</p>
            </div>
            <div className="flex -space-x-2 justify-center">
              {squadMembers.map((member) => (
                <Avatar key={member.id} className={`w-10 h-10 border-3 border-background ${member.color}`}>
                  <AvatarFallback className={`${member.color} text-white`}>
                    {member.avatar}
                  </AvatarFallback>
                </Avatar>
              ))}
            </div>
            <p className="text-sm text-muted-foreground">
              {squadMembers.length} people in this order
            </p>
            <Button className="w-full h-12 rounded-xl" asChild>
              <Link href={`/order/${tableId}/status`}>Track Order</Link>
            </Button>
          </div>
        </DialogContent>
      </Dialog>

      {/* Split Bill Modal */}
      <Dialog open={showSplitBill} onOpenChange={setShowSplitBill}>
        <DialogContent className="sm:max-w-sm mx-4">
          <DialogHeader>
            <DialogTitle className="flex items-center gap-2">
              <Split className="w-5 h-5 text-primary" />
              Split Bill
            </DialogTitle>
            <DialogDescription>
              Choose how to divide the payment
            </DialogDescription>
          </DialogHeader>
          <div className="space-y-4 pt-4">
            <div className="text-center p-4 rounded-2xl bg-secondary">
              <p className="text-sm text-muted-foreground">Total Amount</p>
              <p className="text-3xl font-bold text-foreground">{"₹"}{total}</p>
            </div>
            
            <div className="flex items-center justify-between p-4 rounded-xl bg-secondary/50">
              <div>
                <p className="font-medium text-foreground">Split Equally</p>
                <p className="text-xs text-muted-foreground">Everyone pays the same amount</p>
              </div>
              <Switch checked={splitEqually} onCheckedChange={setSplitEqually} />
            </div>

            {splitEqually ? (
              <>
                <div>
                  <Label htmlFor="split-count" className="text-sm text-muted-foreground">Number of People</Label>
                  <Input 
                    id="split-count" 
                    type="number" 
                    value={splitCount}
                    onChange={(e) => setSplitCount(Math.max(2, Math.min(10, Number.parseInt(e.target.value) || 2)))}
                    min="2" 
                    max="10" 
                    className="mt-1.5 h-12 rounded-xl bg-secondary border-0 text-center text-lg font-semibold"
                  />
                </div>
                <div className="p-4 rounded-2xl bg-primary/10 border border-primary/20">
                  <p className="text-sm text-muted-foreground text-center">Each person pays</p>
                  <p className="text-2xl font-bold text-primary text-center">{"₹"}{equalSplitAmount}</p>
                </div>
              </>
            ) : (
              <div className="space-y-2">
                <p className="text-sm font-medium text-foreground">Pay by what you ordered</p>
                {squadMembers.map((member) => {
                  const memberData = itemsByMember[member.id]
                  if (!memberData) return null
                  const memberTax = Math.round(memberData.subtotal * 0.05)
                  const memberTotal = memberData.subtotal + memberTax
                  return (
                    <div key={member.id} className="flex items-center justify-between p-3 rounded-xl bg-secondary">
                      <div className="flex items-center gap-2">
                        <Avatar className={`w-8 h-8 ${member.color}`}>
                          <AvatarFallback className={`${member.color} text-white text-sm`}>
                            {member.avatar}
                          </AvatarFallback>
                        </Avatar>
                        <div>
                          <p className="font-medium text-foreground text-sm">{member.name}</p>
                          <p className="text-xs text-muted-foreground">
                            {"₹"}{memberData.subtotal} + {"₹"}{memberTax} tax
                          </p>
                        </div>
                      </div>
                      <span className="font-bold text-foreground">{"₹"}{memberTotal}</span>
                    </div>
                  )
                })}
              </div>
            )}
            
            <Button className="w-full h-12 rounded-xl" onClick={() => setShowSplitBill(false)}>
              Apply Split
            </Button>
          </div>
        </DialogContent>
      </Dialog>
    </>
  )
}
