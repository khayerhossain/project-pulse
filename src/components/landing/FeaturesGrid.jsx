import React from 'react';
import { BarChart3, ShieldAlert, Users, CheckCircle, Layout, Zap } from 'lucide-react';

function FeatureCard({ icon, color, title, desc }) {
  return (
    <div className="p-8 rounded-3xl border border-slate-100 bg-slate-50/30 hover:bg-white hover:shadow-xl hover:-translate-y-1 transition-all duration-300 group">
      <div className={`w-14 h-14 rounded-2xl ${color} flex items-center justify-center mb-6 shadow-md group-hover:scale-110 transition-transform`}>
        {icon}
      </div>
      <h3 className="text-xl font-bold text-slate-900 mb-3">{title}</h3>
      <p className="text-slate-600 leading-relaxed">{desc}</p>
    </div>
  );
}

export function FeaturesGrid() {
  return (
    <section id="features" className="py-32 bg-white relative">
        <div className="container mx-auto px-6">
          <div className="text-center mb-20 max-w-3xl mx-auto">
            <h2 className="text-4xl font-bold text-slate-900 mb-6">Built for the Modern Workflow</h2>
            <p className="text-xl text-slate-600 leading-relaxed">Everything you need to keep stakeholders aligned and projects on track. No more surprises.</p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
             <FeatureCard 
               icon={<BarChart3 className="h-6 w-6 text-white" />}
               color="bg-purple-500"
               title="Project Health Scores"
               desc="Automated 0-100 scores based on feedback, confidence, and progress."
             />
             <FeatureCard 
               icon={<ShieldAlert className="h-6 w-6 text-white" />}
               color="bg-amber-500"
               title="Risk Management"
               desc="Identify, track, and mitigate risks before they become blockers."
             />
             <FeatureCard 
               icon={<Users className="h-6 w-6 text-white" />}
               color="bg-indigo-500"
               title="Client Feedback"
               desc="Structured weekly feedback from clients to keep expectations aligned."
             />
             <FeatureCard 
               icon={<CheckCircle className="h-6 w-6 text-white" />}
               color="bg-emerald-500"
               title="Weekly Check-ins"
               desc="Streamlined status updates. Replace long meetings with structured data."
             />
             <FeatureCard 
               icon={<Layout className="h-6 w-6 text-white" />}
               color="bg-pink-500"
               title="Custom Dashboards"
               desc="Unique views for Admins, Employees, and Clients."
             />
             <FeatureCard 
               icon={<Zap className="h-6 w-6 text-white" />}
               color="bg-blue-500"
               title="Smart Alerts"
               desc="Get notified instantly when a project's health dips."
             />
          </div>
        </div>
      </section>
  );
}
