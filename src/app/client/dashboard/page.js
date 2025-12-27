'use client';

import React from 'react';
import { PROJECTS, FEEDBACK } from '@/lib/mockData';
import { ProjectCard } from '@/components/dashboard/ProjectCard';
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/Card';
import { Badge } from '@/components/ui/Badge';
import { MessageSquare } from 'lucide-react';

export default function ClientDashboard() {
  // Mock logged in user (u3 = Sarah Client)
  const currentUserId = 'u3';
  const myProjects = PROJECTS.filter(p => p.clientId === currentUserId || p.client === 'TechCorp Inc.'); // Handle string/ID mismatch in mock

  return (
    <>
      <div className="flex flex-col md:flex-row md:items-center justify-between mb-8 gap-4">
         <div>
            <h2 className="text-2xl font-bold text-slate-900 mb-2">Client Portal</h2>
            <p className="text-slate-500">Track progress and provide healthy feedback.</p>
         </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-8">
           <Card className="bg-indigo-900 text-white border-none relative overflow-hidden">
               {/* Decorative Circle */}
               <div className="absolute -top-10 -right-10 w-40 h-40 bg-indigo-800 rounded-full blur-2xl"></div>
               
               <CardContent className="p-6 relative z-10">
                  <div className="flex items-center gap-3 mb-2">
                     <MessageSquare size={20} className="text-indigo-300" />
                     <h3 className="font-semibold text-indigo-100">Last Feedback</h3>
                  </div>
                  <p className="text-2xl font-bold mb-1">May 18, 2024</p>
                  <p className="text-indigo-300 text-sm">You rated TechCorp CRM a <span className="text-white font-bold">5/5</span></p>
               </CardContent>
           </Card>
      </div>

      <h3 className="text-xl font-bold text-slate-900 mb-4">Your Projects</h3>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {myProjects.map(project => (
           <ProjectCard key={project.id} project={project} role="client" />
        ))}
      </div>
    </>
  );
}
