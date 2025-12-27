'use client';

import Link from 'next/link';

import React from 'react';
import { PROJECTS, CHECKINS } from '@/lib/mockData';
import { ProjectCard } from '@/components/dashboard/ProjectCard';
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { CheckSquare, ListTodo } from 'lucide-react';

export default function EmployeeDashboard() {
  // Mock logged in user (u2 = John Employee)
  const currentUserId = 'u2'; 
  const myProjects = PROJECTS.filter(p => p.teamIds.includes(currentUserId));

  // Determine pending check-ins (mock logic: if no checkin this week)
  const pendingCheckins = myProjects.length; // Simply list all projects as needing check-in for demo

  return (
    <>
      <div className="mb-8">
         <h2 className="text-2xl font-bold text-slate-900 mb-2">My Workspace</h2>
         <p className="text-slate-500">Overview of your assigned projects and weekly tasks.</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-8">
        <Card className="bg-gradient-to-br from-indigo-500 to-purple-600 text-white border-none">
           <CardContent className="p-6">
              <div className="flex items-center gap-4 mb-4">
                 <div className="p-3 bg-white/20 rounded-lg backdrop-blur-sm">
                   <ListTodo size={24} className="text-white" />
                 </div>
                 <div>
                   <p className="text-indigo-100 font-medium">Pending Check-ins</p>
                   <h3 className="text-3xl font-bold">{pendingCheckins}</h3>
                 </div>
              </div>
              <Link href="/employee/check-ins" className="w-full">
                 <Button size="sm" className="w-full bg-white text-indigo-600 hover:bg-slate-100 border-none">
                    Start Weekly Reviews
                 </Button>
               </Link>
           </CardContent>
        </Card>
      </div>

      <h3 className="text-xl font-bold text-slate-900 mb-4">Assigned Projects</h3>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {myProjects.map(project => (
           <ProjectCard key={project.id} project={project} role="employee" />
        ))}
        {myProjects.length === 0 && (
           <p className="text-slate-500 col-span-full">No projects assigned yet.</p>
        )}
      </div>
    </>
  );
}
