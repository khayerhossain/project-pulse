'use client';

import React, { useState } from 'react';
import { RISKS, PROJECTS } from '@/lib/mockData';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/Card';
import { Table, TableHeader, TableBody, TableRow, TableHead, TableCell } from '@/components/ui/Table';
import { Badge } from '@/components/ui/Badge';
import { Button } from '@/components/ui/Button';
import { Plus } from 'lucide-react';
import { Modal } from '@/components/ui/Modal';

export default function AdminRisksPage() {
  const [risks, setRisks] = useState(RISKS);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [newRisk, setNewRisk] = useState({
    projectId: '',
    title: '',
    severity: 'Medium',
    description: ''
  });

  const handleAddRisk = (e) => {
    e.preventDefault();
    const risk = {
      id: `r${Date.now()}`,
      ...newRisk,
      reportedBy: 'u1', // Mock admin
      status: 'Open',
      date: new Date().toISOString().split('T')[0]
    };
    setRisks([risk, ...risks]);
    setIsModalOpen(false);
    setNewRisk({ projectId: '', title: '', severity: 'Medium', description: '' });
  };

  return (
    <div>
      <div className="mb-8 flex justify-between items-center">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">Risk Management</h1>
          <p className="text-slate-500">Monitor and mitigate project risks.</p>
        </div>
        <Button onClick={() => setIsModalOpen(true)} className="flex items-center gap-2">
          <Plus size={16} />
          Report Risk
        </Button>
      </div>

      <Card>
         <CardHeader>
            <CardTitle>All Reported Risks</CardTitle>
         </CardHeader>
         <CardContent>
            <Table>
               <TableHeader>
                  <TableRow>
                     <TableHead>Risk Title</TableHead>
                     <TableHead>Project</TableHead>
                     <TableHead>Reported By</TableHead>
                     <TableHead>Severity</TableHead>
                     <TableHead>Status</TableHead>
                     <TableHead>Date</TableHead>
                  </TableRow>
               </TableHeader>
               <TableBody>
                  {risks.map(risk => {
                     const project = PROJECTS.find(p => p.id === risk.projectId);
                     return (
                        <TableRow key={risk.id}>
                           <TableCell className="font-medium">{risk.title}</TableCell>
                           <TableCell>{project?.name || 'Unknown Project'}</TableCell>
                           <TableCell className="capitalize">{risk.reportedBy}</TableCell>
                           <TableCell>
                              <Badge variant={risk.severity === 'Critical' ? 'destructive' : risk.severity === 'High' ? 'warning' : 'secondary'}>
                                 {risk.severity}
                              </Badge>
                           </TableCell>
                           <TableCell>{risk.status}</TableCell>
                           <TableCell>{risk.date}</TableCell>
                        </TableRow>
                     );
                  })}
               </TableBody>
            </Table>
         </CardContent>
      </Card>

      <Modal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} title="Report New Risk">
        <form onSubmit={handleAddRisk} className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-slate-700 mb-1">Project</label>
            <select 
              required
              className="w-full p-2 border rounded-md"
              value={newRisk.projectId}
              onChange={(e) => setNewRisk({...newRisk, projectId: e.target.value})}
            >
              <option value="">Select Project</option>
              {PROJECTS.map(p => (
                <option key={p.id} value={p.id}>{p.name}</option>
              ))}
            </select>
          </div>
          
          <div>
            <label className="block text-sm font-medium text-slate-700 mb-1">Risk Title</label>
            <input 
              type="text" 
              required
              className="w-full p-2 border rounded-md"
              value={newRisk.title}
              onChange={(e) => setNewRisk({...newRisk, title: e.target.value})}
              placeholder="e.g., API Timeout"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-slate-700 mb-1">Severity</label>
            <select 
              className="w-full p-2 border rounded-md"
              value={newRisk.severity}
              onChange={(e) => setNewRisk({...newRisk, severity: e.target.value})}
            >
              <option value="Low">Low</option>
              <option value="Medium">Medium</option>
              <option value="High">High</option>
              <option value="Critical">Critical</option>
            </select>
          </div>

          <div className="flex justify-end gap-3 mt-6">
            <Button type="button" variant="outline" onClick={() => setIsModalOpen(false)}>Cancel</Button>
            <Button type="submit">Submit Report</Button>
          </div>
        </form>
      </Modal>
    </div>
  );
}
