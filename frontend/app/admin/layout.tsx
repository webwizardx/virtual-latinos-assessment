import type React from "react"
import { AdminLayout } from "@/components/admin-layout"
import { AuthGuard } from "@/components/auth-guard"

export default function AdminLayoutPage({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <AuthGuard requireAuth={true}>
      <AdminLayout>{children}</AdminLayout>
    </AuthGuard>
  )
}
