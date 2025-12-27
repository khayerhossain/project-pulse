import { DashboardLayout } from '@/components/shared/DashboardLayout';

export default function ClientLayout({ children }) {
  return <DashboardLayout role="client">{children}</DashboardLayout>;
}
