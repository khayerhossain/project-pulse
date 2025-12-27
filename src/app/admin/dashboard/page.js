'use client';

import React from 'react';
import { PROJECTS, RISKS } from '@/lib/mockData';
import { KPICard } from '@/components/dashboard/KPICard';
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/Card';
import { Table, TableHeader, TableBody, TableRow, TableHead, TableCell } from '@/components/ui/Table';
import { Badge } from '@/components/ui/Badge';
import { Button } from '@/components/ui/Button';
import { BarChart3, AlertTriangle, CheckCircle, TrendingUp, ArrowRight } from 'lucide-react';
import Link from 'next/link';

export default function AdminDashboard() {
  const totalProjects = PROJECTS.length;
  const criticalProjects = PROJECTS.filter(p => p.status === 'Critical').length;
  const atRiskProjects = PROJECTS.filter(p => p.status === 'At Risk').length;
  const onTrackProjects = PROJECTS.filter(p => p.status === 'On Track').length;

  const highRisks = RISKS.filter(r => r.severity === 'High' || r.severity === 'Critical');

  return (
    <>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <KPICard 
          title="Total Projects" 
          value={totalProjects} 
          icon={BarChart3} 
          color="indigo"
          trend="+2"
          label="this month" 
        />
        <KPICard 
          title="On Track" 
          value={onTrackProjects} 
          icon={CheckCircle} 
          color="emerald" 
          label="Stable performance"
        />
        <KPICard 
          title="At Risk" 
          value={atRiskProjects} 
          icon={AlertTriangle} 
          color="amber" 
          label="Needs attention"
        />
        <KPICard 
          title="Critical Issues" 
          value={criticalProjects} 
          icon={TrendingUp} 
          color="rose"
          label="Immediate action req."
        />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Recent High Risks */}
        <Card className="lg:col-span-2">
          <CardHeader className="flex flex-row items-center justify-between">
            <CardTitle>Critical & High Risks</CardTitle>
            <Button variant="outline" size="sm">View All</Button>
          </CardHeader>
          <CardContent>
            <Table>
              <TableHeader>
                <TableRow>
                   <TableHead>Risk Title</TableHead>
                   <TableHead>Project</TableHead>
                   <TableHead>Severity</TableHead>
                   <TableHead>Status</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {highRisks.map(risk => {
                   const project = PROJECTS.find(p => p.id === risk.projectId);
                   return (
                     <TableRow key={risk.id}>
                       <TableCell className="font-medium">{risk.title}</TableCell>
                       <TableCell>{project?.name}</TableCell>
                       <TableCell>
                         <Badge variant={risk.severity === 'Critical' ? 'destructive' : 'warning'}>
                           {risk.severity}
                         </Badge>
                       </TableCell>
                       <TableCell>{risk.status}</TableCell>
                     </TableRow>
                   );
                })}
                {highRisks.length === 0 && (
                  <TableRow>
                     <TableCell colSpan={4} className="text-center text-slate-500 py-8">
                        No critical risks found. Great job!
                     </TableCell>
                  </TableRow>
                )}
              </TableBody>
            </Table>
          </CardContent>
        </Card>

        {/* At Risk Projects Summary */}
        <Card>
          <CardHeader>
            <CardTitle>Attention Needed</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
             {PROJECTS.filter(p => p.status !== 'On Track').map(p => (
               <div key={p.id} className="p-4 rounded-lg border border-slate-100 bg-slate-50 hover:bg-white hover:shadow-md transition-all">
                  <div className="flex justify-between items-start mb-2">
                     <h4 className="font-semibold text-slate-900">{p.name}</h4>
                     <Badge variant={p.status === 'Critical' ? 'destructive' : 'warning'} className="text-[10px] px-1.5 h-5">
                       {p.status}
                     </Badge>
                  </div>
                  <div className="flex items-center justify-between text-xs text-slate-500">
                     <span>Health Score: <span className={p.healthScore < 50 ? 'text-red-500 font-bold' : 'text-amber-500 font-bold'}>{p.healthScore}</span></span>
                     <Link href={`/admin/projects/${p.id}`} className="text-indigo-600 hover:underline flex items-center gap-1">
                        Fix <ArrowRight size={12} />
                     </Link>
                  </div>
               </div>
             ))}
             {PROJECTS.filter(p => p.status !== 'On Track').length === 0 && (
               <div className="text-center text-slate-500 py-8">
                  All projects are on track.
               </div>
             )}
          </CardContent>
        </Card>
      </div>
    </>
  );
}
