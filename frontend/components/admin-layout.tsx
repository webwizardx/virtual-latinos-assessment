"use client"

import type React from "react"
import { useState } from "react"

import { AdminHeader } from "./admin-header"
import { ResponsiveSidebar } from "./responsive-sidebar"
import { useIsMobile } from "@/components/ui/use-mobile"
import type { User } from "@/lib/types"

interface AdminLayoutProps {
  children: React.ReactNode
  user: User
}

export function AdminLayout({ children, user }: AdminLayoutProps) {
  const [sidebarOpen, setSidebarOpen] = useState(false)
  const isMobile = useIsMobile()

  const handleMenuClick = () => {
    setSidebarOpen(true)
  }

  return (
    <div className="flex h-screen bg-background">
      {!isMobile && <ResponsiveSidebar isOpen={false} onOpenChange={() => {}} />}
      <div className="flex flex-1 flex-col overflow-hidden">
        <AdminHeader user={user} onMenuClick={isMobile ? handleMenuClick : undefined} />
        <main className="flex-1 overflow-auto p-6">{children}</main>
      </div>
      {isMobile && (
        <ResponsiveSidebar isOpen={sidebarOpen} onOpenChange={setSidebarOpen} />
      )}
    </div>
  )
}
