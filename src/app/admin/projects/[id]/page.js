'use client';

import React from 'react';
import { useParams } from 'next/navigation';
import { PROJECTS, RISKS, CHECKINS, FEEDBACK } from '@/lib/mockData';
import { ProjectDetails } from '@/components/dashboard/ProjectDetails';
import { Button } from '@/components/ui/Button';
import { ChevronLeft } from 'lucide-react';
import Link from 'next/link';

export default function AdminProjectDetail() {
  const params = useParams(); // useParams returns a Promise in recent Next.js versions but hooks unwrap it usually, or simple access works if strictly client
  // Wait, in Next.js 15+ params is async in server components but strict client hooks handle it. 
  // Safety: unwrap or treat as object. current `useParams` gives object.
  const id = params.id;

  const project = PROJECTS.find(p => p.id === id);
  const projectRisks = RISKS.filter(r => r.projectId === id);
  const projectCheckins = CHECKINS.filter(c => c.projectId === id);
  const projectFeedback = FEEDBACK.filter(f => f.projectId === id);

  if (!project) return <div className="p-8">Project Not Found</div>;

  return (
    <div>
      <Link href="/admin/dashboard" className="inline-flex items-center text-slate-500 hover:text-indigo-600 mb-6 transition-colors">
         <ChevronLeft size={16} className="mr-1" /> Back to Dashboard
      </Link>
      <ProjectDetails 
        project={project}
        risks={projectRisks}
        checkins={projectCheckins}
        feedback={projectFeedback}
        role="admin"
      />
    </div>
  );
}
