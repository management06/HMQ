import React from "react"
import { StaffHeader } from "@/components/staff/header"

export default function StaffLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <div className="min-h-screen bg-background">
      <StaffHeader />
      <main className="p-4 sm:p-6 max-w-4xl mx-auto">{children}</main>
    </div>
  )
}
