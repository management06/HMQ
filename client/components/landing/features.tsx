import { 
  LayoutDashboard, 
  ClipboardList, 
  UtensilsCrossed, 
  Users2, 
  CreditCard, 
  Building2, 
  BarChart3,
  Bell
} from "lucide-react"

const features = [
  {
    icon: LayoutDashboard,
    title: "Admin Dashboard",
    description: "Complete control over your restaurant operations with revenue tracking, order management, and real-time analytics."
  },
  {
    icon: ClipboardList,
    title: "Order Management",
    description: "Real-time order status updates with live notifications for kitchen and staff coordination."
  },
  {
    icon: UtensilsCrossed,
    title: "Menu Management",
    description: "Easily add, edit categories and items. Set prices, availability, and manage specials on the fly."
  },
  {
    icon: Users2,
    title: "Staff Management",
    description: "Create staff accounts, assign roles, and manage access permissions for your team."
  },
  {
    icon: CreditCard,
    title: "Payment Integration",
    description: "Seamless payment processing with Razorpay. Support for UPI, cards, and digital wallets."
  },
  {
    icon: Building2,
    title: "Multi-Branch Support",
    description: "Manage multiple restaurant locations from a single dashboard with premium plans."
  },
  {
    icon: BarChart3,
    title: "Analytics & Reports",
    description: "Track sales performance, identify best-selling dishes, and optimize your operations."
  },
  {
    icon: Bell,
    title: "Real-time Notifications",
    description: "Instant alerts for new orders, status changes, and important updates across all devices."
  }
]

export function LandingFeatures() {
  return (
    <section id="features" className="py-20 px-4 sm:px-6 lg:px-8 bg-card/50">
      <div className="max-w-7xl mx-auto">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-3xl sm:text-4xl font-bold text-foreground">
            Everything You Need to Run Your Restaurant
          </h2>
          <p className="mt-4 text-muted-foreground text-lg">
            A complete suite of tools designed specifically for modern restaurant operations.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {features.map((feature) => (
            <div
              key={feature.title}
              className="p-6 rounded-xl bg-card border border-border hover:border-primary/50 transition-colors"
            >
              <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center mb-4">
                <feature.icon className="w-5 h-5 text-primary" />
              </div>
              <h3 className="text-base font-semibold text-card-foreground">{feature.title}</h3>
              <p className="mt-2 text-sm text-muted-foreground">{feature.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
