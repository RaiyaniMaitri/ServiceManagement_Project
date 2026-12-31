
'use client';

import React from 'react';
import Link from 'next/link';
import { Wrench, ArrowRight, Shield, Activity, Users, Globe, BarChart3, Layers } from 'lucide-react';

export default function LandingPage() {
  return (
    <div className="min-h-screen bg-white selection:bg-green-100 selection:text-green-900 overflow-x-hidden">
      {/* Navigation */}
      <nav className="fixed top-0 w-full z-50 bg-white/80 backdrop-blur-xl border-b border-slate-100">
        <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 bg-gradient-to-br from-green-600 to-green-700 rounded-xl flex items-center justify-center shadow-lg shadow-green-500/20">
              <Wrench className="w-6 h-6 text-white" />
            </div>
            <h1 className="text-2xl font-black bg-gradient-to-r from-green-700 to-green-900 bg-clip-text text-transparent italic">ServiceHub</h1>
          </div>
          <div className="flex items-center space-x-8">
            <div className="hidden md:flex items-center space-x-8">
              <a href="#features" className="text-sm font-bold text-slate-500 hover:text-green-600 transition-colors uppercase tracking-widest">Platform</a>
              <a href="#solutions" className="text-sm font-bold text-slate-500 hover:text-green-600 transition-colors uppercase tracking-widest">Matrix</a>
            </div>
            <div className="h-6 w-[1px] bg-slate-200 hidden md:block" />
            <div className="flex items-center space-x-3">
              <Link href="/login" className="px-6 py-2.5 text-sm font-bold text-slate-600 hover:text-green-600 transition-all uppercase tracking-widest">Authorize</Link>
              <Link href="/register" className="px-8 py-3 bg-green-600 text-white rounded-xl text-xs font-black uppercase tracking-[0.2em] shadow-xl shadow-green-500/20 hover:bg-green-700 hover:scale-105 transition-all active:scale-95">Enroll Now</Link>
            </div>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <header className="relative pt-40 pb-32 overflow-hidden">
        <div className="absolute top-0 right-0 w-1/2 h-full bg-green-500/5 blur-[120px] pointer-events-none" />
        <div className="absolute bottom-0 left-0 w-1/3 h-1/2 bg-indigo-500/5 blur-[100px] pointer-events-none" />

        <div className="max-w-7xl mx-auto px-6 relative z-10 text-center">
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-green-50 rounded-full border border-green-100 text-green-700 font-bold text-[10px] uppercase tracking-[0.3em] mb-12 animate-in fade-in slide-in-from-top-4 duration-1000">
            <Activity className="w-3 h-3" />
            Operational Excellence v2.0
          </div>
          <h1 className="text-7xl md:text-9xl font-black text-slate-900 tracking-tighter leading-[0.85] mb-8 animate-in fade-in slide-in-from-bottom-8 duration-1000">
            Unified Service <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-green-600 to-emerald-800">Intelligence.</span>
          </h1>
          <p className="max-w-2xl mx-auto text-xl text-slate-500 font-medium leading-relaxed mb-12 animate-in fade-in slide-in-from-bottom-12 duration-1000">
            Streamline campus operations with our high-fidelity service management matrix. Track, resolve, and optimize in real-time.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-6 animate-in fade-in slide-in-from-bottom-16 duration-1000 text-center">
            <Link href="/register" className="group px-12 py-6 bg-slate-900 text-white rounded-2xl text-[10px] font-black uppercase tracking-[0.4em] shadow-2xl shadow-slate-900/40 hover:bg-green-600 transition-all duration-500 flex items-center justify-center gap-4">
              Establish Stream
              <ArrowRight className="w-4 h-4 group-hover:translate-x-2 transition-transform" />
            </Link>
            <Link href="/login" className="px-12 py-6 bg-white border border-slate-200 text-slate-900 rounded-2xl text-[10px] font-black uppercase tracking-[0.4em] hover:bg-slate-50 transition-all duration-500 shadow-xl shadow-slate-100 flex items-center justify-center">
              Console Access
            </Link>
          </div>
        </div>
      </header>

      {/* Feature Matrix */}
      <section id="features" className="py-32 bg-slate-50">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
            <div className="p-10 bg-white rounded-[2.5rem] border border-slate-100 shadow-xl shadow-slate-200/50 group hover:scale-[1.02] transition-all duration-500">
              <div className="w-14 h-14 bg-green-50 rounded-2xl flex items-center justify-center text-green-600 mb-8 group-hover:bg-green-600 group-hover:text-white transition-all duration-500">
                <Layers className="w-7 h-7" />
              </div>
              <h3 className="text-xl font-black text-slate-900 uppercase tracking-tighter italic mb-4">Neural Routing</h3>
              <p className="text-slate-500 font-medium text-sm leading-relaxed">
                Automated ticket distribution based on department logic and technician availability.
              </p>
            </div>
            <div className="p-10 bg-white rounded-[2.5rem] border border-slate-100 shadow-xl shadow-slate-200/50 group hover:scale-[1.02] transition-all duration-500">
              <div className="w-14 h-14 bg-blue-50 rounded-2xl flex items-center justify-center text-blue-600 mb-8 group-hover:bg-blue-600 group-hover:text-white transition-all duration-500">
                <BarChart3 className="w-7 h-7" />
              </div>
              <h3 className="text-xl font-black text-slate-900 uppercase tracking-tighter italic mb-4">Analytic Matrix</h3>
              <p className="text-slate-500 font-medium text-sm leading-relaxed">
                Real-time performance monitoring with high-fidelity visual reports and KPIs.
              </p>
            </div>
            <div className="p-10 bg-white rounded-[2.5rem] border border-slate-100 shadow-xl shadow-slate-200/50 group hover:scale-[1.02] transition-all duration-500">
              <div className="w-14 h-14 bg-indigo-50 rounded-2xl flex items-center justify-center text-indigo-600 mb-8 group-hover:bg-indigo-600 group-hover:text-white transition-all duration-500">
                <Shield className="w-7 h-7" />
              </div>
              <h3 className="text-xl font-black text-slate-900 uppercase tracking-tighter italic mb-4">Secure Protocol</h3>
              <p className="text-slate-500 font-medium text-sm leading-relaxed">
                Enterprise-grade identity management with role-based access control and audit logs.
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
