'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { USERS } from '@/lib/mockData';
import { Button } from '@/components/ui/Button';
import { Input } from '@/components/ui/Input';
import { AlertCircle, ArrowRight } from 'lucide-react';
import { AuthService as Auth } from '@/lib/auth';

export default function LoginPage() {
  const router = useRouter();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  // For Demo: Quick Login Helper
  // Importing USERS from mockData (safe require in client comp for mock)
  const { USERS } = require('@/lib/mockData'); 

  const handleLogin = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    try {
      const { user } = await Auth.login(email, password);
      // Redirect based on role
      if (user.role === 'admin') router.push('/admin/dashboard');
      else if (user.role === 'employee') router.push('/employee/dashboard');
      else if (user.role === 'client') router.push('/client/dashboard');
    } catch (err) {
      setError('Invalid email or password');
    } finally {
      setLoading(false);
    }
  };

  const fillCredentials = (user) => {
    setEmail(user.email);
    setPassword('password'); 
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
               <h1 className="text-3xl font-bold text-slate-900 mt-4">Welcome back</h1>
               <p className="text-slate-500 mt-2">Please sign in to your dashboard.</p>
            </div>

            <form onSubmit={handleLogin} className="space-y-5">
               <Input
                  id="email"
                  type="email"
                  label="Email Address"
                  placeholder="name@company.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
               />
               <Input
                  id="password"
                  type="password"
                  label="Password"
                  placeholder="••••••••"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  required
               />
               
               {error && (
                 <div className="flex items-center gap-2 p-3 text-sm text-red-600 bg-red-50 rounded-md">
                   <AlertCircle size={16} />
                   {error}
                 </div>
               )}

               <Button type="submit" size="lg" className="w-full bg-indigo-600 hover:bg-indigo-700 text-lg h-12" isLoading={loading}>
                  Sign In <ArrowRight size={18} className="ml-2" />
               </Button>
            </form>

            <div className="flex justify-between items-center text-sm">
                <Link href="/register" className="text-slate-500 hover:text-indigo-600">
                    Don't have an account? <span className="font-bold">Sign up</span>
                </Link>
                <a href="#" className="text-indigo-600 font-semibold hover:underline">Forgot password?</a>
            </div>

            {/* Demo Helpers */}
            <div className="mt-8 pt-6 border-t border-slate-100">
              <p className="text-xs text-center text-slate-400 mb-4 uppercase tracking-wider font-semibold">One-Click Demo Login</p>
              <div className="grid grid-cols-3 gap-2">
                {USERS.map(u => (
                  <button
                    key={u.id}
                    onClick={() => fillCredentials(u)}
                    className="text-xs p-2 rounded border border-slate-200 hover:bg-slate-50 hover:border-indigo-300 transition-colors text-center"
                  >
                    <div className="font-medium text-slate-700 capitalize">{u.role}</div>
                  </button>
                ))}
              </div>
            </div>
         </div>
       </div>

       {/* Right Side - Visuals */}
       <div className="hidden lg:flex w-1/2 bg-slate-900 relative overflow-hidden items-center justify-center text-white p-12">
          {/* Background Gradients */}
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_bottom_right,_var(--tw-gradient-stops))] from-purple-900 via-slate-900 to-slate-950"></div>
          <div className="absolute bottom-0 right-0 w-[600px] h-[600px] bg-indigo-600 rounded-full mix-blend-overlay filter blur-3xl opacity-10 animate-blob"></div>
          
          <div className="relative z-10 max-w-xl text-center">
             <div className="mb-8">
                 <img 
                    src="https://i.ibb.co/xKc3nK0L/2.jpg" 
                    alt="Dashboard" 
                    className="rounded-xl shadow-2xl border border-white/10 opacity-80 hover:scale-105 transition-transform duration-700" 
                 />
             </div>
             <h2 className="text-3xl font-bold mb-4">Monitor performance in real-time</h2>
             <p className="text-indigo-200 text-lg">Your entire project portfolio at a glance. Catch risks, track health, and deliver on time.</p>
          </div>
       </div>
    </div>
  );
}
