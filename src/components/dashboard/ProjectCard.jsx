import React from 'react';
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from '@/components/ui/Card';
import { Badge } from '@/components/ui/Badge';
import { Button } from '@/components/ui/Button';
import { ArrowRight, Calendar, Activity } from 'lucide-react';
import Link from 'next/link';
import { cn } from '@/lib/utils';

export function ProjectCard({ project, role }) {
  const getHealthColor = (score) => {
    if (score >= 70) return 'text-emerald-600';
    if (score >= 40) return 'text-amber-500';
    return 'text-red-600';
  };

  const getStatusVariant = (status) => {
     switch(status) {
        case 'On Track': return 'success';
        case 'At Risk': return 'warning';
        case 'Critical': return 'destructive';
        default: return 'secondary';
     }
  };

  // Base path for details link depending on role
  const detailPath = `/${role}/projects/${project.id}`;

  return (
    <Card className="flex flex-col h-full hover:border-indigo-200 transition-colors group">
      <CardHeader>
        <div className="flex justify-between items-start mb-2">
           <Badge variant={getStatusVariant(project.status)}>{project.status}</Badge>
           <div className={cn("flex items-center gap-1 font-bold text-lg", getHealthColor(project.healthScore))}>
              <Activity size={18} />
              {project.healthScore}
           </div>
        </div>
        <CardTitle className="text-xl group-hover:text-indigo-600 transition-colors">{project.name}</CardTitle>
        <p className="text-sm text-slate-500 mt-1">{project.client}</p>
      </CardHeader>
      
      <CardContent className="flex-1">
        <p className="text-slate-600 text-sm line-clamp-2 mb-4">
          {project.description}
        </p>
        
        <div className="flex items-center gap-2 text-sm text-slate-400">
           <Calendar size={14} />
           <span>Due {project.deadline}</span>
        </div>
      </CardContent>
      
      <CardFooter className="pt-4 border-t border-slate-100">
        <Link href={detailPath} className="w-full">
          <Button variant="ghost" className="w-full justify-between hover:bg-indigo-50 hover:text-indigo-600 group-hover:translate-x-1 transition-all">
             View Details
             <ArrowRight size={16} />
          </Button>
        </Link>
      </CardFooter>
    </Card>
  );
}
