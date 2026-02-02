"use client"

import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog"
import { Check, CreditCard, Calendar, ArrowRight, Building2, Users, Zap } from "lucide-react"

const currentPlan = {
  name: "Standard",
  price: 800,
  billingCycle: "monthly",
  nextBilling: "February 15, 2026",
  features: [
    "1 Restaurant Location",
    "Up to 8 Staff Accounts",
    "QR Code Generation",
    "Menu Management",
    "Order Management",
    "Advanced Analytics",
    "Priority Support",
    "Custom Branding"
  ]
}

const plans = [
  {
    name: "Basic",
    price: 500,
    description: "Perfect for small restaurants getting started.",
    features: [
      "1 Restaurant Location",
      "Up to 4 Staff Accounts",
      "QR Code Generation",
      "Menu Management",
      "Order Management",
      "Basic Analytics"
    ],
    icon: Zap,
    highlighted: false
  },
  {
    name: "Standard",
    price: 800,
    description: "For growing restaurants with larger teams.",
    features: [
      "1 Restaurant Location",
      "Up to 8 Staff Accounts",
      "QR Code Generation",
      "Menu Management",
      "Order Management",
      "Advanced Analytics",
      "Priority Support",
      "Custom Branding"
    ],
    icon: Users,
    highlighted: true,
    current: true
  },
  {
    name: "Premium",
    price: 1800,
    description: "For restaurant chains and enterprise needs.",
    features: [
      "Multi-Branch Support",
      "Unlimited Staff Accounts",
      "QR Code Generation",
      "Menu Management",
      "Order Management",
      "Enterprise Analytics",
      "24/7 Priority Support",
      "Custom Branding",
      "API Access",
      "Dedicated Account Manager"
    ],
    icon: Building2,
    highlighted: false
  }
]

const invoices = [
  { id: "INV-001", date: "Jan 15, 2026", amount: 800, status: "paid" },
  { id: "INV-002", date: "Dec 15, 2025", amount: 800, status: "paid" },
  { id: "INV-003", date: "Nov 15, 2025", amount: 800, status: "paid" },
  { id: "INV-004", date: "Oct 15, 2025", amount: 500, status: "paid" },
]

export default function SubscriptionPage() {
  const [showUpgrade, setShowUpgrade] = useState(false)

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-semibold text-foreground">Subscription</h1>
        <p className="text-muted-foreground">Manage your subscription plan and billing.</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <Card className="lg:col-span-2">
          <CardHeader>
            <CardTitle className="text-lg font-medium">Current Plan</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex items-start justify-between">
              <div>
                <div className="flex items-center gap-2">
                  <h3 className="text-2xl font-bold text-card-foreground">{currentPlan.name}</h3>
                  <Badge className="bg-primary/10 text-primary">Active</Badge>
                </div>
                <p className="text-muted-foreground mt-1">
                  {"₹"}{currentPlan.price}/month
                </p>
              </div>
              <Button onClick={() => setShowUpgrade(true)}>
                Upgrade Plan
                <ArrowRight className="w-4 h-4 ml-2" />
              </Button>
            </div>

            <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-3">
              {currentPlan.features.map((feature) => (
                <div key={feature} className="flex items-center gap-2 text-sm">
                  <Check className="w-4 h-4 text-primary shrink-0" />
                  <span className="text-card-foreground">{feature}</span>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="text-lg font-medium">Billing Info</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex items-center gap-3 p-3 rounded-lg bg-secondary">
              <Calendar className="w-5 h-5 text-muted-foreground" />
              <div>
                <p className="text-sm font-medium text-card-foreground">Next Billing</p>
                <p className="text-xs text-muted-foreground">{currentPlan.nextBilling}</p>
              </div>
            </div>
            <div className="flex items-center gap-3 p-3 rounded-lg bg-secondary">
              <CreditCard className="w-5 h-5 text-muted-foreground" />
              <div>
                <p className="text-sm font-medium text-card-foreground">Payment Method</p>
                <p className="text-xs text-muted-foreground">**** **** **** 4242</p>
              </div>
            </div>
            <Button variant="outline" className="w-full bg-transparent">
              Update Payment Method
            </Button>
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader>
          <CardTitle className="text-lg font-medium">Billing History</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-3">
            {invoices.map((invoice) => (
              <div
                key={invoice.id}
                className="flex items-center justify-between p-3 rounded-lg bg-secondary"
              >
                <div className="flex items-center gap-4">
                  <div>
                    <p className="text-sm font-medium text-card-foreground">{invoice.id}</p>
                    <p className="text-xs text-muted-foreground">{invoice.date}</p>
                  </div>
                </div>
                <div className="flex items-center gap-4">
                  <p className="font-medium text-card-foreground">{"₹"}{invoice.amount}</p>
                  <Badge variant="outline" className="text-green-500 border-green-500/30">
                    Paid
                  </Badge>
                  <Button variant="ghost" size="sm">
                    Download
                  </Button>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      <Dialog open={showUpgrade} onOpenChange={setShowUpgrade}>
        <DialogContent className="sm:max-w-3xl">
          <DialogHeader>
            <DialogTitle>Upgrade Your Plan</DialogTitle>
          </DialogHeader>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 pt-4">
            {plans.map((plan) => {
              const PlanIcon = plan.icon
              return (
                <div
                  key={plan.name}
                  className={`relative p-4 rounded-xl border ${
                    plan.highlighted
                      ? "bg-card border-primary"
                      : "bg-card border-border"
                  }`}
                >
                  {plan.current && (
                    <Badge className="absolute -top-2 right-2 bg-primary text-primary-foreground text-xs">
                      Current
                    </Badge>
                  )}
                  <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center mb-3">
                    <PlanIcon className="w-5 h-5 text-primary" />
                  </div>
                  <h3 className="font-semibold text-card-foreground">{plan.name}</h3>
                  <div className="flex items-baseline gap-1 mt-1">
                    <span className="text-2xl font-bold text-card-foreground">{"₹"}{plan.price}</span>
                    <span className="text-sm text-muted-foreground">/mo</span>
                  </div>
                  <p className="text-xs text-muted-foreground mt-2">{plan.description}</p>
                  <ul className="mt-4 space-y-2">
                    {plan.features.slice(0, 4).map((feature) => (
                      <li key={feature} className="flex items-center gap-2 text-xs">
                        <Check className="w-3 h-3 text-primary shrink-0" />
                        <span className="text-card-foreground">{feature}</span>
                      </li>
                    ))}
                    {plan.features.length > 4 && (
                      <li className="text-xs text-muted-foreground">
                        +{plan.features.length - 4} more features
                      </li>
                    )}
                  </ul>
                  <Button
                    className="w-full mt-4"
                    variant={plan.current ? "outline" : plan.highlighted ? "default" : "outline"}
                    disabled={plan.current}
                  >
                    {plan.current ? "Current Plan" : plan.price > currentPlan.price ? "Upgrade" : "Downgrade"}
                  </Button>
                </div>
              )
            })}
          </div>
        </DialogContent>
      </Dialog>
    </div>
  )
}
