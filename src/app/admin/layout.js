import { DashboardLayout } from '@/components/shared/DashboardLayout';

export default function AdminLayout({ children }) {
  return <DashboardLayout role="admin">{children}</DashboardLayout>;
}
