'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { Button } from '@/components/ui/Button';
import { Input } from '@/components/ui/Input';
import { AlertCircle, ArrowRight } from 'lucide-react';

export default function RegisterPage() {
  const router = useRouter();
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: '',
    confirmPassword: ''
  });
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleRegister = async (e) => {
    e.preventDefault();
    setError('');
    
    if (formData.password !== formData.confirmPassword) {
      setError("Passwords do not match");
      return;
    }

    setLoading(true);

    // Mock registration delay
    setTimeout(() => {
        setLoading(false);
        // In a real app, calls registration API here.
        // For now, redirect to login
        router.push('/login');
    }, 1500);
  };

  return (
    <div className="min-h-screen flex bg-white">
      {/* Left Side - Form */}
      <div className="w-full lg:w-1/2 flex items-center justify-center p-8 animate-in slide-in-from-left-4 duration-500">
        <div className="w-full max-w-md space-y-8">
           <div className="text-center lg:text-left">
              <Link href="/" className="inline-flex items-center gap-2 font-bold text-2xl text-indigo-600 mb-8">
                 <div className="w-8 h-8 rounded-lg bg-indigo-600 flex items-center justify-center text-white">P</div>
                 ProjectPulse
              </Link>
              <h1 className="text-3xl font-bold text-slate-900 mt-4">Create your account</h1>
              <p className="text-slate-500 mt-2">Start managing your projects like a pro today.</p>
           </div>

           <form onSubmit={handleRegister} className="space-y-5">
              <Input
                 id="name"
                 label="Full Name"
                 placeholder="John Doe"
                 value={formData.name}
                 onChange={(e) => setFormData({...formData, name: e.target.value})}
                 required
              />
              <Input
                 id="email"
                 type="email"
                 label="Email Address"
                 placeholder="name@company.com"
                 value={formData.email}
                 onChange={(e) => setFormData({...formData, email: e.target.value})}
                 required
              />
              <Input
                 id="password"
                 type="password"
                 label="Password"
                 placeholder="••••••••"
                 value={formData.password}
                 onChange={(e) => setFormData({...formData, password: e.target.value})}
                 required
              />
              <Input
                 id="confirmPassword"
                 type="password"
                 label="Confirm Password"
                 placeholder="••••••••"
                 value={formData.confirmPassword}
                 onChange={(e) => setFormData({...formData, confirmPassword: e.target.value})}
                 required
              />

              {error && (
                <div className="flex items-center gap-2 p-3 text-sm text-red-600 bg-red-50 rounded-md">
                  <AlertCircle size={16} />
                  {error}
                </div>
              )}

              <Button type="submit" size="lg" className="w-full bg-indigo-600 hover:bg-indigo-700 text-lg h-12" isLoading={loading}>
                 Create Account <ArrowRight size={18} className="ml-2" />
              </Button>
           </form>

           <p className="text-center text-slate-500 text-sm">
              Already have an account? {' '}
              <Link href="/login" className="text-indigo-600 font-bold hover:underline">
                 Log in
              </Link>
           </p>
        </div>
      </div>

      {/* Right Side - Visuals */}
      <div className="hidden lg:flex w-1/2 bg-slate-900 relative overflow-hidden items-center justify-center text-white p-12">
         {/* Background Gradients */}
         <div className="absolute inset-0 bg-slate-900">
            <img 
               src="https://i.ibb.co/LdpC83jn/Today-I-was-experimenting-with-meaningless-sets-of-words-to-create-prompts-I-th.jpg" 
               alt="Background" 
               className="w-full h-full object-cover opacity-50"
            />
         </div>
         <div className="absolute inset-0 bg-gradient-to-br from-indigo-600/50 to-purple-800/50 mix-blend-overlay"></div>
         
         <div className="relative z-10 max-w-xl">
            <h2 className="text-4xl font-bold mb-6 leading-tight">"The transparency ProjectPulse provides has completely transformed our client relationships."</h2>
            <div className="flex items-center gap-4">
               <div className="w-12 h-12 bg-white/20 rounded-full flex items-center justify-center font-bold">S</div>
               <div>
                  <p className="font-bold">Sarah Johnson</p>
                  <p className="text-indigo-200 text-sm">CEO, TechStart Inc.</p>
               </div>
            </div>
         </div>
      </div>
    </div>
  );
}
