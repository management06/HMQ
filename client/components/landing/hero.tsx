import { Button } from "@/components/ui/button"
import Link from "next/link"
import { ArrowRight, QrCode, Users, CreditCard } from "lucide-react"

export function LandingHero() {
  return (
    <section className="pt-32 pb-20 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <div className="text-center max-w-4xl mx-auto">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 border border-primary/20 mb-8">
            <span className="text-sm text-primary font-medium">Now with Group Ordering</span>
            <ArrowRight className="w-4 h-4 text-primary" />
          </div>
          
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-foreground leading-tight text-balance">
            Transform Your Restaurant with{" "}
            <span className="text-primary">QR-Based Ordering</span>
          </h1>
          
          <p className="mt-6 text-lg text-muted-foreground max-w-2xl mx-auto text-pretty">
            Let customers scan, order, and pay seamlessly. Manage your menu, track orders in real-time, 
            and boost efficiency with our all-in-one restaurant SaaS platform.
          </p>

          <div className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-4">
            <Button size="lg" asChild className="w-full sm:w-auto">
              <Link href="/signup">
                Start Free Trial
                <ArrowRight className="w-4 h-4 ml-2" />
              </Link>
            </Button>
            <Button size="lg" variant="outline" asChild className="w-full sm:w-auto bg-transparent">
              <Link href="#how-it-works">See How It Works</Link>
            </Button>
          </div>
        </div>

        <div className="mt-20 grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="p-6 rounded-xl bg-card border border-border">
            <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center mb-4">
              <QrCode className="w-6 h-6 text-primary" />
            </div>
            <h3 className="text-lg font-semibold text-card-foreground">QR Code Ordering</h3>
            <p className="mt-2 text-sm text-muted-foreground">
              Customers scan table QR codes to browse menus and place orders directly from their phones.
            </p>
          </div>

          <div className="p-6 rounded-xl bg-card border border-border">
            <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center mb-4">
              <Users className="w-6 h-6 text-primary" />
            </div>
            <h3 className="text-lg font-semibold text-card-foreground">Squad Ordering</h3>
            <p className="mt-2 text-sm text-muted-foreground">
              Groups can order together with a shared cart and easily split the bill at checkout.
            </p>
          </div>

          <div className="p-6 rounded-xl bg-card border border-border">
            <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center mb-4">
              <CreditCard className="w-6 h-6 text-primary" />
            </div>
            <h3 className="text-lg font-semibold text-card-foreground">Flexible Payments</h3>
            <p className="mt-2 text-sm text-muted-foreground">
              Pay now or later options with UPI, cards, and digital wallets integration.
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}
