import { QrCode, Smartphone, ShoppingCart, CreditCard } from "lucide-react"

const steps = [
  {
    icon: QrCode,
    step: "01",
    title: "Scan QR Code",
    description: "Customer scans the unique QR code placed on their table to access your digital menu."
  },
  {
    icon: Smartphone,
    step: "02",
    title: "Browse & Select",
    description: "Browse menu categories, view item details, and add favorites to cart. Option to join a group order."
  },
  {
    icon: ShoppingCart,
    step: "03",
    title: "Place Order",
    description: "Review cart, add special instructions, and submit order directly to the kitchen."
  },
  {
    icon: CreditCard,
    step: "04",
    title: "Pay & Enjoy",
    description: "Pay now or later. Split bills with friends. Your order is prepared while you relax."
  }
]

export function LandingHowItWorks() {
  return (
    <section id="how-it-works" className="py-20 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-3xl sm:text-4xl font-bold text-foreground">
            How It Works
          </h2>
          <p className="mt-4 text-muted-foreground text-lg">
            A seamless ordering experience for your customers in just 4 simple steps.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {steps.map((step, index) => (
            <div key={step.step} className="relative">
              {index < steps.length - 1 && (
                <div className="hidden lg:block absolute top-12 left-full w-full h-px bg-border -translate-x-1/2" />
              )}
              <div className="text-center">
                <div className="relative inline-flex">
                  <div className="w-24 h-24 rounded-2xl bg-card border border-border flex items-center justify-center">
                    <step.icon className="w-10 h-10 text-primary" />
                  </div>
                  <span className="absolute -top-2 -right-2 w-8 h-8 rounded-full bg-primary text-primary-foreground text-sm font-semibold flex items-center justify-center">
                    {step.step}
                  </span>
                </div>
                <h3 className="mt-6 text-lg font-semibold text-foreground">{step.title}</h3>
                <p className="mt-2 text-sm text-muted-foreground">{step.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
