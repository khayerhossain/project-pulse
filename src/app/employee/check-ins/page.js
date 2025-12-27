'use client';

import React, { useState } from 'react';
import { PROJECTS } from '@/lib/mockData';
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { Input } from '@/components/ui/Input'; // Basic Input, might need Textarea
import { Modal } from '@/components/ui/Modal';
import { Badge } from '@/components/ui/Badge';
import { AlertTriangle, CheckCircle } from 'lucide-react';

export default function CheckInsPage() {
  const [selectedProject, setSelectedProject] = useState('');
  const [progress, setProgress] = useState('');
  const [blockers, setBlockers] = useState('');
  const [confidence, setConfidence] = useState(5);
  const [submitted, setSubmitted] = useState(false);
  const [isRiskModalOpen, setRiskModalOpen] = useState(false);

  // Risk Form State
  const [riskTitle, setRiskTitle] = useState('');
  const [riskSeverity, setRiskSeverity] = useState('Medium');

  const handleSubmit = (e) => {
    e.preventDefault();
    // Simulate submission
    setTimeout(() => {
       setSubmitted(true);
       // Reset form
       setProgress('');
       setBlockers('');
    }, 1000);
  };

  const handleRiskSubmit = (e) => {
    e.preventDefault();
    alert(`Risk Reported: ${riskTitle} (${riskSeverity})`);
    setRiskModalOpen(false);
    setRiskTitle('');
  };

  if (submitted) {
    return (
      <div className="flex flex-col items-center justify-center h-[50vh] text-center space-y-4">
         <div className="w-16 h-16 bg-emerald-100 rounded-full flex items-center justify-center text-emerald-600 mb-2">
            <CheckCircle size={32} />
         </div>
         <h2 className="text-2xl font-bold text-slate-900">Check-in Submitted!</h2>
         <p className="text-slate-500">Great job keeping the stakeholders updated.</p>
         <Button onClick={() => setSubmitted(false)} variant="outline">Submit Another</Button>
      </div>
    );
  }

  return (
    <div className="max-w-2xl mx-auto">
      <div className="mb-6 flex justify-between items-center">
        <div>
           <h1 className="text-2xl font-bold text-slate-900">Weekly Check-in</h1>
           <p className="text-slate-500">Update the team on your progress and any blockers.</p>
        </div>
        <Button variant="destructive" onClick={() => setRiskModalOpen(true)} className="gap-2">
           <AlertTriangle size={16} /> Report Risk
        </Button>
      </div>

      <Card>
        <CardContent className="pt-6">
          <form onSubmit={handleSubmit} className="space-y-6">
             <div className="space-y-2">
               <label className="text-sm font-medium">Select Project</label>
               <select 
                 className="w-full h-10 rounded-md border border-slate-300 bg-white px-3 py-2 text-sm focus:ring-2 focus:ring-indigo-500 outline-none"
                 value={selectedProject}
                 onChange={(e) => setSelectedProject(e.target.value)}
                 required
               >
                 <option value="">-- Choose Project --</option>
                 {PROJECTS.map(p => (
                   <option key={p.id} value={p.id}>{p.name}</option>
                 ))}
               </select>
             </div>

             <div className="space-y-2">
                <label className="text-sm font-medium">Progress Summary</label>
                <textarea 
                  className="w-full min-h-[100px] rounded-md border border-slate-300 bg-white px-3 py-2 text-sm focus:ring-2 focus:ring-indigo-500 outline-none"
                  placeholder="What did you accomplish this week?"
                  value={progress}
                  onChange={(e) => setProgress(e.target.value)}
                  required
                />
             </div>

             <div className="space-y-2">
                <label className="text-sm font-medium">Blockers (Optional)</label>
                <textarea 
                  className="w-full min-h-[80px] rounded-md border border-slate-300 bg-white px-3 py-2 text-sm focus:ring-2 focus:ring-indigo-500 outline-none"
                  placeholder="Is anything holding you back?"
                  value={blockers}
                  onChange={(e) => setBlockers(e.target.value)}
                />
             </div>

             <div className="space-y-2">
                <label className="text-sm font-medium block">Confidence Level ({confidence}/5)</label>
                <input 
                  type="range" 
                  min="1" 
                  max="5" 
                  step="1" 
                  value={confidence}
                  onChange={(e) => setConfidence(Number(e.target.value))}
                  className="w-full h-2 bg-slate-200 rounded-lg appearance-none cursor-pointer accent-indigo-600"
                />
                <div className="flex justify-between text-xs text-slate-400">
                   <span>Low Confidence</span>
                   <span>Very Confident</span>
                </div>
             </div>

             <Button type="submit" className="w-full" size="lg">Submit Check-in</Button>
          </form>
        </CardContent>
      </Card>

      {/* Risk Modal */}
      <Modal 
        isOpen={isRiskModalOpen} 
        onClose={() => setRiskModalOpen(false)}
        title="Report a Risk"
      >
         <form onSubmit={handleRiskSubmit} className="space-y-4">
            <Input 
               label="Risk Title"
               placeholder="e.g. API limit reached"
               value={riskTitle}
               onChange={(e) => setRiskTitle(e.target.value)}
               required
            />
            <div className="space-y-2">
               <label className="text-sm font-medium">Severity</label>
               <select 
                  className="w-full h-10 rounded-md border border-slate-300 bg-white px-3 py-2 text-sm focus:ring-2 focus:ring-indigo-500"
                  value={riskSeverity}
                  onChange={(e) => setRiskSeverity(e.target.value)}
               >
                  <option>Low</option>
                  <option>Medium</option>
                  <option>High</option>
                  <option>Critical</option>
               </select>
            </div>
            <div className="flex justify-end gap-2 mt-4">
               <Button type="button" variant="ghost" onClick={() => setRiskModalOpen(false)}>Cancel</Button>
               <Button type="submit" variant="destructive">Report Risk</Button>
            </div>
         </form>
      </Modal>
    </div>
  );
}
