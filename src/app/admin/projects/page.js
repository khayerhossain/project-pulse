'use client';

import React from 'react';
import { PROJECTS } from '@/lib/mockData';
import { ProjectCard } from '@/components/dashboard/ProjectCard';
import { Button } from '@/components/ui/Button';
import { Plus } from 'lucide-react';

export default function AdminProjectsPage() {
  return (
    <div>
      <div className="flex justify-between items-center mb-8">
        <h1 className="text-2xl font-bold text-slate-900">All Projects</h1>
        <Button className="gap-2">
           <Plus size={18} /> New Project
        </Button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {PROJECTS.map(project => (
           <ProjectCard key={project.id} project={project} role="admin" />
        ))}
      </div>
    </div>
  );
}
