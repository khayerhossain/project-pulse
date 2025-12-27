import { DashboardLayout } from '@/components/shared/DashboardLayout';

export default function EmployeeLayout({ children }) {
  return <DashboardLayout role="employee">{children}</DashboardLayout>;
}
