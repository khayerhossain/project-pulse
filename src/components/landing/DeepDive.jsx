import React from 'react';
import { Activity, CheckCircle } from 'lucide-react';

export function DeepDive() {
  return (
    <section className="py-24 bg-slate-50">
        <div className="container mx-auto px-6">
          <div className="flex flex-col md:flex-row items-center gap-16">
            <div className="md:w-1/2">
              <div className="inline-block p-3 bg-purple-100 rounded-2xl text-purple-700 mb-6">
                <Activity size={32} />
              </div>
              <h2 className="text-4xl font-bold text-slate-900 mb-6">Data-Driven Health Scores</h2>
              <p className="text-lg text-slate-600 mb-8 leading-relaxed">
                ProjectPulse aggregates data from team check-ins, risk reports, and client feedback to calculate a real-time health score for every project.
              </p>
              <ul className="space-y-4">
                {["Algorithmic scoring", "Trend analysis", "Custom weightings"].map((item, i) => (
                  <li key={i} className="flex items-center gap-3 text-slate-700 font-medium">
                    <CheckCircle className="text-green-500 h-5 w-5 flex-shrink-0" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
            <div className="md:w-1/2 relative group">
              <div className="absolute -inset-4 bg-gradient-to-r from-purple-500 to-indigo-500 rounded-2xl opacity-20 blur-xl transition duration-500"></div>
              <div className="relative bg-white rounded-2xl shadow-xl border border-slate-100 p-8">
                 <div className="w-full space-y-4">
                    <div className="flex justify-between items-center bg-slate-50 p-4 rounded-xl border border-slate-100">
                       <span className="font-semibold text-slate-700">Alpha Logistics</span>
                       <span className="px-3 py-1 bg-green-100 text-green-700 rounded-full text-sm font-bold">92/100</span>
                    </div>
                    <div className="flex justify-between items-center bg-slate-50 p-4 rounded-xl border-l-4 border-amber-500 shadow-sm">
                       <span className="font-semibold text-slate-700">Beta Commerce</span>
                       <span className="px-3 py-1 bg-amber-100 text-amber-700 rounded-full text-sm font-bold">68/100</span>
                    </div>
                 </div>
              </div>
            </div>
          </div>
        </div>
      </section>
  );
}
