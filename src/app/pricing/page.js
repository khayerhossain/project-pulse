import Link from 'next/link';
import { Button } from '@/components/ui/Button';
import { Check, ChevronDown } from 'lucide-react';
import PublicNavbar from '@/components/shared/PublicNavbar';
import { Footer } from '@/components/landing/Footer'; 

export default function PricingPage() {
  return (
    <div className="min-h-screen bg-white">
      <PublicNavbar />

      <main className="pt-32 pb-20">
        <div className="container mx-auto px-6">
          <div className="text-center mb-16 animate-in fade-in slide-in-from-bottom-4 duration-700">
            <h1 className="text-4xl md:text-6xl font-extrabold text-slate-900 mb-6">
              Simple, Transparent <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-600 to-purple-600">Pricing</span>
            </h1>
            <p className="text-xl text-slate-600 max-w-2xl mx-auto">
              Choose the plan that fits your team size. No hidden fees, cancel anytime.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto mb-24 animate-in fade-in slide-in-from-bottom-8 duration-700 delay-200">
             {/* Starter */}
             <PricingCard 
                title="Starter" 
                price="$29" 
                period="/mo"
                features={["Up to 5 Projects", "Basic Health Scores", "3 Team Members", "Email Support"]} 
             />
             
             {/* Pro */}
             <PricingCard 
                title="Pro" 
                price="$99" 
                period="/mo"
                isPopular
                features={["Unlimited Projects", "Advanced Risk Analytics", "15 Team Members", "Client Portal Access", "Priority Support"]} 
             />
             
             {/* Enterprise */}
             <PricingCard 
                title="Enterprise" 
                price="Custom" 
                period=""
                features={["Unlimited Everything", "Custom Integrations", "Dedicated Success Manager", "SLA", "On-premise Option"]} 
             />
          </div>

          {/* FAQ Section */}
          <div className="max-w-3xl mx-auto animate-in fade-in slide-in-from-bottom-10 duration-700 delay-300">
             <h2 className="text-3xl font-bold text-center text-slate-900 mb-12">Frequently Asked Questions</h2>
             <div className="space-y-4">
                <FaqItem 
                  question="How is the health score calculated?" 
                  answer="We combine data from team sentiment, risk severity, and client feedback to generate a weighted score. You can customize these weights in the settings." 
                />
                <FaqItem 
                  question="Can I invite unlimited clients?" 
                  answer="Yes! Client access is free and unlimited on all Pro and Enterprise plans. We believe transparency shouldn't have a paywall." 
                />
                <FaqItem 
                  question="Do you integrate with Jira and Linear?" 
                  answer="Currently we have beta integrations with Jira and linear for syncing task completion statuses. Full bi-directional sync is coming in Q3." 
                />
                <FaqItem 
                  question="Is my data secure?" 
                  answer="Absolutely. We use bank-grade AES-256 encryption for all data at rest and in transit. We are SOC2 compliant." 
                />
             </div>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}

function PricingCard({ title, price, period, features, isPopular }) {
   return (
      <div className={`p-8 rounded-3xl border ${isPopular ? 'border-indigo-600 bg-indigo-50/10 shadow-xl scale-105 z-10' : 'border-slate-100 bg-white hover:shadow-lg'} transition-all relative flex flex-col`}>
         {isPopular && <div className="absolute top-0 left-1/2 transform -translate-x-1/2 -translate-y-1/2 bg-indigo-600 text-white px-4 py-1 rounded-full text-sm font-bold">Most Popular</div>}
         <div className="mb-6">
            <h3 className="text-lg font-bold text-slate-500 uppercase tracking-widest">{title}</h3>
            <div className="mt-4 flex items-baseline">
               <span className="text-5xl font-extrabold text-slate-900">{price}</span>
               <span className="text-slate-500 font-medium ml-2">{period}</span>
            </div>
         </div>
         <ul className="space-y-4 mb-8 flex-1">
            {features.map((feature, i) => (
               <li key={i} className="flex items-center gap-3">
                  <Check className="text-indigo-600 h-5 w-5 flex-shrink-0" />
                  <span className="text-slate-700">{feature}</span>
               </li>
            ))}
         </ul>
         <Link href="/register" className="w-full">
            <Button className={`w-full h-12 rounded-xl text-lg ${isPopular ? 'bg-indigo-600 hover:bg-indigo-700' : 'bg-slate-900 hover:bg-slate-800'}`}>
               Choose {title}
            </Button>
         </Link>
      </div>
   );
}

function FaqItem({ question, answer }) {
   return (
      <div className="border border-slate-200 rounded-lg p-6 hover:border-indigo-300 transition-colors bg-slate-50/50">
         <h4 className="font-bold text-xl text-slate-900 mb-2 flex justify-between items-center group cursor-pointer">
            {question}
            <ChevronDown className="text-slate-400 group-hover:text-indigo-600 transition-colors" />
         </h4>
         <p className="text-slate-600 leading-relaxed">{answer}</p>
      </div>
   );
}
