'use client';

import React from 'react';
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/Card';
import { Badge } from '@/components/ui/Badge';
import { Table, TableHeader, TableBody, TableRow, TableHead, TableCell } from '@/components/ui/Table';
import { 
  Activity, 
  Calendar, 
  User, 
  AlertTriangle, 
  CheckSquare, 
  MessageSquare
} from 'lucide-react';

export function ProjectDetails({ project, risks, checkins, feedback, role }) {
  if (!project) return <div>Project not found</div>;

  return (
    <div className="space-y-8">
      {/* Header Section */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
           <div className="flex items-center gap-3 mb-2">
             <h1 className="text-3xl font-bold text-slate-900">{project.name}</h1>
             <Badge variant={project.status === 'Critical' ? 'destructive' : project.status === 'At Risk' ? 'warning' : 'success'}>
               {project.status}
             </Badge>
           </div>
           <p className="text-slate-500 max-w-2xl">{project.description}</p>
        </div>
        
        <div className="flex items-center gap-4 bg-white p-4 rounded-xl shadow-sm border border-slate-200">
           <div>
              <p className="text-xs text-slate-500 uppercase font-bold tracking-wider">Health Score</p>
              <div className="flex items-baseline gap-1">
                <span className={`text-3xl font-bold ${project.healthScore >= 70 ? 'text-emerald-600' : project.healthScore >= 40 ? 'text-amber-500' : 'text-red-600'}`}>
                  {project.healthScore}
                </span>
                <span className="text-slate-400">/ 100</span>
              </div>
           </div>
           <Activity className="text-slate-300 h-10 w-10" />
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
         {/* Main Info */}
         <div className="md:col-span-2 space-y-8">
            {/* Overview */}
            <Card>
               <CardHeader><CardTitle>Project Overview</CardTitle></CardHeader>
               <CardContent className="space-y-4">
                  <div className="grid grid-cols-2 gap-4">
                     <div>
                        <p className="text-sm text-slate-500 mb-1">Client</p>
                        <div className="flex items-center gap-2 font-medium">
                           <User size={16} /> {project.client}
                        </div>
                     </div>
                     <div>
                        <p className="text-sm text-slate-500 mb-1">Timeline</p>
                        <div className="flex items-center gap-2 font-medium">
                           <Calendar size={16} /> {project.startDate} — {project.deadline}
                        </div>
                     </div>
                  </div>
               </CardContent>
            </Card>

            {/* Check-ins */}
            <Card>
               <CardHeader className="flex flex-row items-center justify-between">
                  <CardTitle className="flex items-center gap-2">
                    <CheckSquare size={20} className="text-indigo-500" /> 
                    Recent Check-ins
                  </CardTitle>
               </CardHeader>
               <CardContent>
                  {checkins.length > 0 ? (
                    <div className="space-y-6">
                      {checkins.map(c => (
                        <div key={c.id} className="border-l-2 border-slate-200 pl-4 space-y-2">
                           <div className="flex justify-between text-sm">
                              <span className="font-bold text-slate-700">{c.week}</span>
                              <span className="text-slate-400">{c.date}</span>
                           </div>
                           <p className="text-slate-600 text-sm">{c.progress}</p>
                           {c.blockers && c.blockers !== 'None' && (
                             <p className="text-red-500 text-xs font-semibold">Blocker: {c.blockers}</p>
                           )}
                           <Badge variant="outline" className="text-xs">Confidence: {c.confidence}/5</Badge>
                        </div>
                      ))}
                    </div>
                  ) : (
                    <p className="text-slate-500 text-sm">No check-ins yet.</p>
                  )}
               </CardContent>
            </Card>
            
            {/* Feedback */}
            <Card>
               <CardHeader className="flex flex-row items-center justify-between">
                  <CardTitle className="flex items-center gap-2">
                    <MessageSquare size={20} className="text-blue-500" /> 
                    Client Feedback
                  </CardTitle>
               </CardHeader>
               <CardContent>
                  {feedback.length > 0 ? (
                    <div className="space-y-6">
                      {feedback.map(f => (
                        <div key={f.id} className="p-4 bg-slate-50 rounded-lg">
                           <div className="flex justify-between mb-2">
                              <Badge variant={f.satisfaction >= 4 ? 'success' : 'warning'}>
                                Satisfaction: {f.satisfaction}/5
                              </Badge>
                              <span className="text-xs text-slate-400">{f.date}</span>
                           </div>
                           <p className="text-slate-700 italic">"{f.comment}"</p>
                        </div>
                      ))}
                    </div>
                  ) : (
                    <p className="text-slate-500 text-sm">No feedback received.</p>
                  )}
               </CardContent>
            </Card>
         </div>

         {/* Sidebar Stats & Risks */}
         <div className="space-y-8">
            <Card>
              <CardHeader>
                 <CardTitle className="flex items-center gap-2 text-rose-600">
                    <AlertTriangle size={20} /> Risks
                 </CardTitle>
              </CardHeader>
              <CardContent>
                 <div className="space-y-4">
                    {risks.map(r => (
                      <div key={r.id} className="p-3 bg-red-50 rounded-md border border-red-100">
                         <div className="flex justify-between items-start mb-1">
                            <span className="font-semibold text-sm text-red-900">{r.title}</span>
                            <Badge variant={r.severity === 'Critical' ? 'destructive' : 'secondary'} className="text-[10px] px-1">
                               {r.severity}
                            </Badge>
                         </div>
                         <p className="text-xs text-red-700">{r.status}</p>
                      </div>
                    ))}
                    {risks.length === 0 && <p className="text-sm text-slate-500">No active risks.</p>}
                 </div>
              </CardContent>
            </Card>

            <Card>
               <CardHeader><CardTitle>Activity Timeline</CardTitle></CardHeader>
               <CardContent>
                  <div className="space-y-4 relative before:absolute before:left-2 before:top-2 before:bottom-2 before:w-[2px] before:bg-slate-100">
                     {project.recentActivity.map(a => (
                        <div key={a.id} className="relative pl-8">
                           <div className="absolute left-0 top-1 w-4 h-4 rounded-full border-2 border-white bg-indigo-500 shadow-sm"></div>
                           <p className="text-xs text-slate-400 mb-0.5">{a.date}</p>
                           <p className="text-sm text-slate-700 font-medium">{a.content}</p>
                           <p className="text-xs text-slate-500 capitalize">by {a.type} - {a.user}</p>
                        </div>
                     ))}
                     {project.recentActivity.length === 0 && <p className="pl-8 text-sm text-slate-500">No recent activity.</p>}
                  </div>
               </CardContent>
            </Card>
         </div>
      </div>
    </div>
  );
}
