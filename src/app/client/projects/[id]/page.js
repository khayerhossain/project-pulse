'use client';

import React from 'react';
import { useParams } from 'next/navigation';
import { PROJECTS, RISKS, CHECKINS, FEEDBACK } from '@/lib/mockData';
import { ProjectDetails } from '@/components/dashboard/ProjectDetails';
import { ChevronLeft } from 'lucide-react';
import Link from 'next/link';

export default function ClientProjectDetail() {
  const { id } = useParams();

  const project = PROJECTS.find(p => p.id === id);
  // Clients generally see risks? The req says "Risk list" in "Each project page". So yes.
  // Although in real life maybe filtered. I'll show all as per req.
  const projectRisks = RISKS.filter(r => r.projectId === id); 
  const projectCheckins = CHECKINS.filter(c => c.projectId === id);
  const projectFeedback = FEEDBACK.filter(f => f.projectId === id);

  if (!project) return <div className="p-8">Project Not Found</div>;

  return (
    <div>
      <Link href="/client/dashboard" className="inline-flex items-center text-slate-500 hover:text-indigo-600 mb-6 transition-colors">
         <ChevronLeft size={16} className="mr-1" /> Back to Dashboard
      </Link>
      <ProjectDetails 
        project={project}
        risks={projectRisks}
        checkins={projectCheckins}
        feedback={projectFeedback}
        role="client"
      />
    </div>
  );
}
