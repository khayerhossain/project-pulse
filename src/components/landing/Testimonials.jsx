import React from 'react';

function TestimonialCard({ quote, author, role }) {
   return (
      <div className="bg-slate-50 p-8 rounded-3xl shadow-sm border border-slate-100 hover:shadow-md transition-shadow">
         <div className="text-indigo-500 mb-6">
            <svg width="40" height="40" viewBox="0 0 24 24" fill="currentColor"><path d="M14.017 21L14.017 18C14.017 16.8954 14.9124 16 16.017 16H19.017C19.5693 16 20.017 15.5523 20.017 15V9C20.017 8.44772 19.5693 8 19.017 8H15.017C14.4647 8 14.017 8.44772 14.017 9V11C14.017 11.5523 13.5693 12 13.017 12H12.017V5H22.017V15C22.017 18.3137 19.3307 21 16.017 21H14.017ZM5.0166 21L5.0166 18C5.0166 16.8954 5.91203 16 7.0166 16H10.0166C10.5689 16 11.0166 15.5523 11.0166 15V9C11.0166 8.44772 10.5689 8 10.0166 8H6.0166C5.46432 8 5.0166 8.44772 5.0166 9V11C5.0166 11.5523 4.56889 12 4.0166 12H3.0166V5H13.0166V15C13.0166 18.3137 10.3303 21 7.0166 21H5.0166Z" /></svg>
         </div>
         <p className="text-xl text-slate-800 mb-8 italic font-medium">"{quote}"</p>
         <div className="flex items-center gap-4">
            <div className="w-12 h-12 bg-gradient-to-br from-indigo-400 to-purple-500 rounded-full flex items-center justify-center text-white font-bold text-lg shadow-sm">
               {author[0]}
            </div>
            <div>
               <h5 className="font-bold text-slate-900">{author}</h5>
               <p className="text-sm text-slate-500 uppercase tracking-wide font-semibold">{role}</p>
            </div>
         </div>
      </div>
   );
}

export function Testimonials() {
  return (
    <section className="py-32 bg-white">
         <div className="container mx-auto px-6">
            <h2 className="text-3xl font-bold text-center text-slate-900 mb-16">Loved by Product Teams</h2>
            <div className="grid md:grid-cols-3 gap-8">
               <TestimonialCard 
                  quote="ProjectPulse saved us from a massive failure. The risk alerts flagged a backend issue two weeks early."
                  author="Michael Chen"
                  role="CTO, DevWorks"
               />
               <TestimonialCard 
                  quote="Our clients love the transparency. The weekly feedback loop has improved our satisfaction scores by 40%."
                  author="Emma Davis"
                  role="Product Lead, Studio X"
               />
               <TestimonialCard 
                  quote="The health score algorithm is frighteningly accurate. It knows a project is going off track before I do."
                  author="James Wilson"
                  role="PM, BuildIt"
               />
            </div>
         </div>
      </section>
  );
}
