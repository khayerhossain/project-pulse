'use client';

import React, { useEffect, useState } from 'react';
import { Sidebar } from '@/components/shared/Sidebar';
import { Topbar } from '@/components/shared/Topbar';
import { AuthService } from '@/lib/auth';
import { useRouter } from 'next/navigation';

export function DashboardLayout({ children, role }) {
  const router = useRouter();
  const [user, setUser] = useState(null);
  const [isClient, setIsClient] = useState(false);

  useEffect(() => {
    setIsClient(true);
    const currentUser = AuthService.getUser();
    if (!currentUser) {
      router.push('/login');
      return;
    }
    setUser(currentUser);
  }, [router]);

  if (!isClient || !user) return null; // or a loading spinner

  return (
    <div className="flex h-screen bg-slate-50 overflow-hidden">
      <Sidebar role={role} user={user} />
      
      <div className="flex-1 flex flex-col h-full overflow-hidden">
        <Topbar title={`${role.charAt(0).toUpperCase() + role.slice(1)} Dashboard`} />
        
        <main className="flex-1 overflow-y-auto p-8">
          <div className="max-w-7xl mx-auto space-y-8">
            {children}
          </div>
        </main>
      </div>
    </div>
  );
}
