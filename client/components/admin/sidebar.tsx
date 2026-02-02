"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import { cn } from "@/lib/utils"
import {
  LayoutDashboard,
  ClipboardList,
  UtensilsCrossed,
  Users,
  CreditCard,
  Settings,
  Building2,
  BarChart3,
  QrCode,
  LogOut
} from "lucide-react"

import { useRouter } from "next/navigation"
import useSignout from "@/lib/hooks/useSignout"
import useAuthStore from "@/lib/useAuthStore"
import { useMemo } from "react"

const navigation = [
  { name: "Dashboard", href: "/admin", icon: LayoutDashboard },
  { name: "Orders", href: "/admin/orders", icon: ClipboardList },
  { name: "Menu", href: "/admin/menu", icon: UtensilsCrossed },
  { name: "Staff", href: "/admin/staff", icon: Users },
  { name: "Tables & QR", href: "/admin/tables", icon: QrCode },
  { name: "Analytics", href: "/admin/analytics", icon: BarChart3 },
  { name: "Branches", href: "/admin/branches", icon: Building2 },
  { name: "Subscription", href: "/admin/subscription", icon: CreditCard },
  { name: "Settings", href: "/admin/settings", icon: Settings },
]

export function AdminSidebar() {
  const pathname = usePathname()
  const router = useRouter()
  const { mutateAsync: signOut, isPending: signingOut } = useSignout()
  const { user, setUser } = useAuthStore()

  const initials = useMemo(() => {
    if (!user?.name) return "JD"
    return user.name.split(" ").map((n) => n[0]).slice(0, 2).join("").toUpperCase()
  }, [user])

  const handleSignOut = async () => {
    try {
      await signOut()
    } catch {
      // ignore errors
    } finally {
      setUser(null)
      router.push("/login")
    }
  }

  return (
    <aside className="fixed inset-y-0 left-0 z-50 hidden lg:flex w-64 flex-col bg-sidebar border-r border-sidebar-border">
      <div className="flex h-16 items-center gap-2 px-6 border-b border-sidebar-border">
        <div className="w-8 h-8 rounded-lg bg-sidebar-primary flex items-center justify-center">
          <QrCode className="w-5 h-5 text-sidebar-primary-foreground" />
        </div>
        <span className="text-lg font-semibold text-sidebar-foreground">QRDine</span>
      </div>

      <nav className="flex-1 px-4 py-4 space-y-1 overflow-y-auto">
        {navigation.map((item) => {
          const isActive = pathname === item.href || (item.href !== "/admin" && pathname.startsWith(item.href))
          return (
            <Link
              key={item.name}
              href={item.href}
              className={cn(
                "flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-colors",
                isActive
                  ? "bg-sidebar-accent text-sidebar-accent-foreground"
                  : "text-sidebar-foreground/70 hover:bg-sidebar-accent hover:text-sidebar-accent-foreground"
              )}
            >
              <item.icon className="w-5 h-5" />
              {item.name}
            </Link>
          )
        })}
      </nav>

      <div className="p-4 border-t border-sidebar-border">
        <div className="flex items-center gap-3 px-3 py-2">
          <div className="w-8 h-8 rounded-full bg-sidebar-accent flex items-center justify-center">
            <span className="text-sm font-medium text-sidebar-accent-foreground">{initials}</span>
          </div>
          <div className="flex-1 min-w-0">
            <p className="text-sm font-medium text-sidebar-foreground truncate">{user?.name ?? "John Doe"}</p>
            <p className="text-xs text-sidebar-foreground/60 truncate">{user?.email ?? "john@restaurant.com"}</p>
          </div>
        </div>
        <button
          type="button"
          onClick={handleSignOut}
          disabled={signingOut}
          className="mt-2 w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium text-sidebar-foreground/70 hover:bg-sidebar-accent hover:text-sidebar-accent-foreground transition-colors disabled:opacity-60"
        >
          <LogOut className="w-5 h-5" />
          Sign out
        </button>
      </div>
    </aside>
  )
}
