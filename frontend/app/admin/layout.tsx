import type React from 'react';
import { AdminLayout } from '@/components/admin/AdminLayout';
import { AuthGuard } from '@/components/AuthGuard';

export default function AdminLayoutPage({ children }: { children: React.ReactNode }) {
  return (
    <AuthGuard requireAuth={true}>
      <AdminLayout>{children}</AdminLayout>
    </AuthGuard>
  );
}
