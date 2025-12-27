import React from 'react';
import { Card, CardContent } from '@/components/ui/Card';
import { cn } from '@/lib/utils';

export function KPICard({ title, value, label, icon: Icon, trend, color = 'indigo' }) {
  const colorStyles = {
    indigo: 'bg-indigo-50 text-indigo-600',
    emerald: 'bg-emerald-50 text-emerald-600',
    amber: 'bg-amber-50 text-amber-600',
    rose: 'bg-rose-50 text-rose-600',
  };

  return (
    <Card className="hover:shadow-lg transition-shadow duration-300">
      <CardContent className="p-6">
        <div className="flex justify-between items-start">
          <div>
            <p className="text-sm font-medium text-slate-500 mb-1">{title}</p>
            <h3 className="text-2xl font-bold text-slate-900">{value}</h3>
          </div>
          <div className={cn('p-3 rounded-lg', colorStyles[color])}>
            <Icon size={20} />
          </div>
        </div>
        {(label || trend) && (
          <div className="mt-4 flex items-center gap-2 text-sm">
             {trend && (
               <span className={cn(
                 "font-medium",
                 trend.startsWith('+') ? "text-emerald-600" : "text-rose-600"
               )}>
                 {trend}
               </span>
             )}
             <span className="text-slate-400">{label}</span>
          </div>
        )}
      </CardContent>
    </Card>
  );
}
