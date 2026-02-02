import React from "react"
import { CustomerHeader } from "@/components/customer/header"

export default async function OrderLayout({
  children,
  params,
}: {
  children: React.ReactNode
  params: Promise<{ tableId: string }>
}) {
  const { tableId } = await params
  
  return (
    <div className="min-h-screen bg-background pb-24">
      <CustomerHeader tableId={tableId} />
      <main className="max-w-lg mx-auto">{children}</main>
    </div>
  )
}
