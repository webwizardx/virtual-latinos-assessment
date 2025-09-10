import type React from "react"
import { AdminLayout } from "@/components/admin-layout"
import type { User } from "@/lib/types"

// Mock user data - in real app this would come from BetterAuth
const mockUser: User = {
  id: 1,
  name: "John Admin",
  email: "admin@company.com",
  is_admin: true,
}

export default function AdminLayoutPage({
  children,
}: {
  children: React.ReactNode
}) {
  return <AdminLayout user={mockUser}>{children}</AdminLayout>
}
