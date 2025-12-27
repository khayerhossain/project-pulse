'use client';

import React from 'react';
import { PROJECTS } from '@/lib/mockData';
import { ProjectCard } from '@/components/dashboard/ProjectCard';

export default function EmployeeProjectsPage() {
  const currentUserId = 'u2'; 
  const myProjects = PROJECTS.filter(p => p.teamIds.includes(currentUserId));

  return (
    <div>
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-slate-900">My Projects</h1>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {myProjects.map(project => (
           <ProjectCard key={project.id} project={project} role="employee" />
        ))}
        {myProjects.length === 0 && <p>No projects assigned.</p>}
      </div>
    </div>
  );
}
