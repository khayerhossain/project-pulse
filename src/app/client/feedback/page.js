'use client';

import React, { useState } from 'react';
import { PROJECTS } from '@/lib/mockData';
import { Card, CardContent } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { CheckCircle, Flag } from 'lucide-react';
import { cn } from '@/lib/utils';

export default function FeedbackPage() {
  const [selectedProject, setSelectedProject] = useState('');
  const [satisfaction, setSatisfaction] = useState(0);
  const [communication, setCommunication] = useState(0);
  const [comment, setComment] = useState('');
  const [flagIssue, setFlagIssue] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setTimeout(() => {
       setSubmitted(true);
       setComment('');
       setSatisfaction(0);
    }, 1000);
  };

  const StarRating = ({ value, onChange, label }) => (
    <div className="space-y-2">
       <label className="text-sm font-medium">{label}</label>
       <div className="flex gap-2">
          {[1, 2, 3, 4, 5].map((star) => (
             <button
               key={star}
               type="button"
               onClick={() => onChange(star)}
               className={cn(
                 "w-10 h-10 rounded-lg text-lg font-bold transition-all",
                 value >= star ? "bg-indigo-500 text-white shadow-md scale-105" : "bg-slate-100 text-slate-300 hover:bg-slate-200"
               )}
             >
               {star}
             </button>
          ))}
       </div>
    </div>
  );

  if (submitted) {
    return (
      <div className="flex flex-col items-center justify-center h-[50vh] text-center space-y-4">
         <div className="w-16 h-16 bg-indigo-100 rounded-full flex items-center justify-center text-indigo-600 mb-2">
            <CheckCircle size={32} />
         </div>
         <h2 className="text-2xl font-bold text-slate-900">Thank You!</h2>
         <p className="text-slate-500">Your feedback helps us improve every day.</p>
         <Button onClick={() => setSubmitted(false)} variant="outline">Give Feedback Again</Button>
      </div>
    );
  }

  return (
    <div className="max-w-2xl mx-auto">
      <div className="mb-6">
         <h1 className="text-2xl font-bold text-slate-900">Provide Feedback</h1>
         <p className="text-slate-500">How is your project going?</p>
      </div>

      <Card>
        <CardContent className="pt-6">
          <form onSubmit={handleSubmit} className="space-y-8">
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

             <StarRating 
               label="Overall Satisfaction" 
               value={satisfaction} 
               onChange={setSatisfaction}
             />
             
             <StarRating 
               label="Communication Quality" 
               value={communication} 
               onChange={setCommunication}
             />

             <div className="space-y-2">
                <label className="text-sm font-medium">Comments</label>
                <textarea 
                  className="w-full min-h-[120px] rounded-md border border-slate-300 bg-white px-3 py-2 text-sm focus:ring-2 focus:ring-indigo-500 outline-none"
                  placeholder="Share your thoughts..."
                  value={comment}
                  onChange={(e) => setComment(e.target.value)}
                  required
                />
             </div>

             <div className="flex items-center gap-2 p-4 bg-red-50 rounded-lg border border-red-100">
                <button 
                  type="button"
                  onClick={() => setFlagIssue(!flagIssue)}
                  className={cn(
                    "w-5 h-5 rounded border flex items-center justify-center transition-colors",
                    flagIssue ? "bg-red-600 border-red-600" : "bg-white border-red-200"
                  )}
                >
                   {flagIssue && <CheckCircle size={14} className="text-white" />}
                </button>
                <div className="flex items-center gap-2 text-red-800 text-sm font-medium cursor-pointer" onClick={() => setFlagIssue(!flagIssue)}>
                   <Flag size={16} /> Flag a critical issue that needs immediate attention
                </div>
             </div>

             <Button type="submit" className="w-full" size="lg" disabled={satisfaction === 0}>
               Submit Feedback
             </Button>
          </form>
        </CardContent>
      </Card>
    </div>
  );
}
