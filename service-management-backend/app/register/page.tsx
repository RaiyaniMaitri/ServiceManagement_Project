
'use client';

import React from 'react';
import Link from 'next/link';
import { Wrench, ArrowLeft, Mail, Lock, User, Building } from 'lucide-react';

export default function RegisterPage() {
    return (
        <div className="min-h-screen bg-[#fcfdfc] flex items-center justify-center p-6 selection:bg-green-100 italic">
            <Link href="/" className="absolute top-12 left-12 flex items-center gap-3 text-slate-400 hover:text-green-600 transition-all group font-black uppercase text-[10px] tracking-widest not-italic">
                <div className="w-8 h-8 rounded-xl bg-white border border-slate-100 flex items-center justify-center group-hover:border-green-100 group-hover:bg-green-50 transition-all">
                    <ArrowLeft className="w-4 h-4" />
                </div>
                Return Home
            </Link>

            <div className="max-w-2xl w-full">
                <div className="text-center mb-12">
                    <div className="inline-flex items-center justify-center w-16 h-16 bg-gradient-to-br from-green-600 to-green-700 rounded-2xl shadow-2xl shadow-green-500/20 mb-8">
                        <Wrench className="w-8 h-8 text-white" />
                    </div>
                    <h1 className="text-4xl font-black text-slate-900 tracking-tighter uppercase italic">Create Account</h1>
                    <p className="text-slate-400 font-bold uppercase text-[10px] tracking-[0.3em] mt-3">Personnel Enrollment Interface</p>
                </div>

                <div className="bg-white rounded-[3rem] shadow-2xl shadow-slate-200/50 border border-slate-100 p-12 relative overflow-hidden not-italic">
                    <div className="absolute top-0 right-0 w-32 h-32 bg-green-500/5 blur-[50px] rounded-full" />

                    <form className="space-y-8 relative z-10">
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                            <div className="space-y-3">
                                <label className="text-[10px] font-black text-slate-500 uppercase tracking-widest pl-1">Full Name</label>
                                <div className="relative group">
                                    <div className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-300 group-focus-within:text-green-600 transition-colors">
                                        <User className="w-5 h-5" />
                                    </div>
                                    <input
                                        type="text"
                                        placeholder="Ex: John Matrix"
                                        className="w-full bg-slate-50/50 border border-transparent rounded-2xl py-4 pl-12 pr-6 text-sm font-bold focus:bg-white focus:border-green-200 focus:ring-4 focus:ring-green-500/5 transition-all outline-none placeholder:text-slate-300 placeholder:font-normal"
                                    />
                                </div>
                            </div>
                            <div className="space-y-3">
                                <label className="text-[10px] font-black text-slate-500 uppercase tracking-widest pl-1">Operational Email</label>
                                <div className="relative group">
                                    <div className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-300 group-focus-within:text-green-600 transition-colors">
                                        <Mail className="w-5 h-5" />
                                    </div>
                                    <input
                                        type="email"
                                        placeholder="john@matrix.ops"
                                        className="w-full bg-slate-50/50 border border-transparent rounded-2xl py-4 pl-12 pr-6 text-sm font-bold focus:bg-white focus:border-green-200 focus:ring-4 focus:ring-green-500/5 transition-all outline-none placeholder:text-slate-300 placeholder:font-normal"
                                    />
                                </div>
                            </div>
                            <div className="space-y-3">
                                <label className="text-[10px] font-black text-slate-500 uppercase tracking-widest pl-1">Security Access Code</label>
                                <div className="relative group">
                                    <div className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-300 group-focus-within:text-green-600 transition-colors">
                                        <Lock className="w-5 h-5" />
                                    </div>
                                    <input
                                        type="password"
                                        placeholder="Min. 8 Chars"
                                        className="w-full bg-slate-50/50 border border-transparent rounded-2xl py-4 pl-12 pr-6 text-sm font-bold focus:bg-white focus:border-green-200 focus:ring-4 focus:ring-green-500/5 transition-all outline-none placeholder:text-slate-300 placeholder:font-normal"
                                    />
                                </div>
                            </div>
                            <div className="space-y-3">
                                <label className="text-[10px] font-black text-slate-500 uppercase tracking-widest pl-1">Unit Assignment</label>
                                <div className="relative group">
                                    <div className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-300 group-focus-within:text-green-600 transition-colors">
                                        <Building className="w-5 h-5" />
                                    </div>
                                    <select className="w-full bg-slate-50/50 border border-transparent rounded-2xl py-4 pl-12 pr-6 text-sm font-bold focus:bg-white focus:border-green-200 focus:ring-4 focus:ring-green-500/5 transition-all outline-none appearance-none">
                                        <option>IT Operations</option>
                                        <option>Electrical Logistics</option>
                                        <option>Maintenance Control</option>
                                        <option>Administration</option>
                                    </select>
                                </div>
                            </div>
                        </div>

                        <button type="submit" className="w-full py-6 bg-slate-900 text-white rounded-[1.5rem] text-[10px] font-black uppercase tracking-[0.4em] shadow-2xl shadow-slate-900/20 hover:bg-green-600 transition-all duration-500 active:scale-[0.98] mt-4">
                            Establish Identity Profile
                        </button>
                    </form>

                    <div className="mt-12 pt-8 border-t border-slate-50 text-center">
                        <p className="text-sm font-bold text-slate-400">
                            Already part of the matrix? <Link href="/login" className="text-green-600 hover:text-green-700 font-black uppercase tracking-widest text-[10px] ml-2">Authorize Now</Link>
                        </p>
                    </div>
                </div>
            </div>
        </div>
    );
}
