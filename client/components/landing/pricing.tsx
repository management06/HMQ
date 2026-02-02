import { Button } from "@/components/ui/button"
import { Check } from "lucide-react"
import Link from "next/link"

const plans = [
  {
    name: "Basic",
    price: "500",
    description: "Perfect for small restaurants getting started.",
    features: [
      "1 Restaurant Location",
      "Up to 4 Staff Accounts",
      "QR Code Generation",
      "Menu Management",
      "Order Management",
      "Basic Analytics"
    ],
    highlighted: false
  },
  {
    name: "Standard",
    price: "800",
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
    highlighted: true
  },
  {
    name: "Premium",
    price: "1,800",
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
    highlighted: false
  }
]

export function LandingPricing() {
  return (
    <section id="pricing" className="py-20 px-4 sm:px-6 lg:px-8 bg-card/50">
      <div className="max-w-7xl mx-auto">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-3xl sm:text-4xl font-bold text-foreground">
            Plans and Pricing
          </h2>
          <p className="mt-4 text-muted-foreground text-lg">
            Choose the plan that fits your restaurant. All plans include a 14-day free trial.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-5xl mx-auto">
          {plans.map((plan) => (
            <div
              key={plan.name}
              className={`relative p-8 rounded-2xl border ${
                plan.highlighted
                  ? "bg-card border-primary shadow-lg shadow-primary/10"
                  : "bg-card border-border"
              }`}
            >
              {plan.highlighted && (
                <div className="absolute -top-3 left-1/2 -translate-x-1/2">
                  <span className="px-3 py-1 rounded-full bg-primary text-primary-foreground text-xs font-medium">
                    Recommended
                  </span>
                </div>
              )}

              <div className="text-center">
                <h3 className="text-xl font-semibold text-card-foreground">{plan.name}</h3>
                <div className="mt-4 flex items-baseline justify-center gap-1">
                  <span className="text-4xl font-bold text-card-foreground">{"₹"}{plan.price}</span>
                  <span className="text-muted-foreground">/month</span>
                </div>
                <p className="mt-2 text-sm text-muted-foreground">{plan.description}</p>
              </div>

              <ul className="mt-8 space-y-3">
                {plan.features.map((feature) => (
                  <li key={feature} className="flex items-start gap-3">
                    <Check className="w-5 h-5 text-primary shrink-0 mt-0.5" />
                    <span className="text-sm text-card-foreground">{feature}</span>
                  </li>
                ))}
              </ul>

              <Button
                className="w-full mt-8"
                variant={plan.highlighted ? "default" : "outline"}
                asChild
              >
                <Link href="/signup">Get Started</Link>
              </Button>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
