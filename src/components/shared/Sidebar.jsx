'use client';

import React from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { cn } from '@/lib/utils';
import { 
  LayoutDashboard, 
  Briefcase, 
  AlertTriangle, 
  Users, 
  CheckSquare, 
  MessageSquare, 
  LogOut,
  Settings
} from 'lucide-react';
import { AuthService } from '@/lib/auth';

const ROLE_LINKS = {
  admin: [
    { title: 'Dashboard', href: '/admin/dashboard', icon: LayoutDashboard },
    { title: 'Projects', href: '/admin/projects', icon: Briefcase },
    { title: 'Risks', href: '/admin/risks', icon: AlertTriangle },
    { title: 'Users', href: '/admin/users', icon: Users },
  ],
  employee: [
    { title: 'Dashboard', href: '/employee/dashboard', icon: LayoutDashboard },
    { title: 'My Projects', href: '/employee/projects', icon: Briefcase },
    { title: 'Check-ins', href: '/employee/check-ins', icon: CheckSquare },
  ],
  client: [
    { title: 'Dashboard', href: '/client/dashboard', icon: LayoutDashboard },
    { title: 'Feedback', href: '/client/feedback', icon: MessageSquare },
  ],
};

export function Sidebar({ role = 'admin', user }) {
  const pathname = usePathname();
  const links = ROLE_LINKS[role] || [];

  return (
    <div className="flex flex-col h-full bg-slate-900 text-white w-64">
      {/* Brand */}
      <div className="p-6 border-b border-slate-800">
        <div className="flex items-center gap-2 font-bold text-2xl tracking-tight text-indigo-400">
          <div className="w-8 h-8 rounded-lg bg-indigo-500 flex items-center justify-center text-white">
            P
          </div>
          ProjectPulse
        </div>
      </div>

      {/* Nav */}
      <nav className="flex-1 p-4 space-y-2 overflow-y-auto">
        {links.map((link) => {
          const Icon = link.icon;
          const isActive = pathname.startsWith(link.href);
          
          return (
            <Link
              key={link.href}
              href={link.href}
              className={cn(
                'flex items-center gap-3 px-4 py-3 rounded-lg text-sm font-medium transition-colors',
                isActive 
                  ? 'bg-indigo-600 text-white shadow-lg shadow-indigo-900/50' 
                  : 'text-slate-400 hover:text-white hover:bg-slate-800'
              )}
            >
              <Icon size={20} />
              {link.title}
            </Link>
          );
        })}
      </nav>

      {/* User & Logout */}
      <div className="p-4 border-t border-slate-800">
        <div className="flex items-center gap-3 px-2 mb-4">
          <div className="w-10 h-10 rounded-full bg-indigo-500/20 flex items-center justify-center text-indigo-200 border border-indigo-500/30">
            {user?.name?.[0] || 'U'}
          </div>
          <div className="flex-1 min-w-0">
            <p className="text-sm font-medium truncate text-white">{user?.name || 'User'}</p>
            <p className="text-xs text-slate-500 truncate capitalize">{role}</p>
          </div>
        </div>
        
        <button 
          onClick={() => AuthService.logout()}
          className="flex items-center w-full gap-3 px-4 py-2 text-sm font-medium text-red-400 rounded-lg hover:bg-red-400/10 transition-colors"
        >
          <LogOut size={18} />
          Sign Out
        </button>
      </div>
    </div>
  );
}
