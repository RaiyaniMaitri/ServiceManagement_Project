'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { Mail, Lock, ArrowRight, Eye, EyeOff, User, Chrome, Github, UserCog, UserCircle, Briefcase } from 'lucide-react';

export default function SignupPage() {
    const router = useRouter();
    const [showPassword, setShowPassword] = useState(false);
    const [isLoading, setIsLoading] = useState(false);
    const [role, setRole] = useState<'hod' | 'requestor' | 'technician'>('requestor');

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setIsLoading(true);
        // Simulate signup and redirect
        setTimeout(() => {
            setIsLoading(false);
            router.push(`/dashboard/${role}`);
        }, 1500);
    };

    const roles = [
        { id: 'requestor', label: 'Requestor', icon: UserCircle, color: 'blue' },
        { id: 'technician', label: 'Technician', icon: Briefcase, color: 'purple' },
        { id: 'hod', label: 'HOD', icon: UserCog, color: 'indigo' },
    ] as const;

    return (
        <div className="min-h-screen w-full flex items-center justify-center bg-[#0a0a0a] relative overflow-hidden font-sans selection:bg-blue-500/30">
            {/* Background Decorative Elements */}
            <div className="absolute top-[-10%] right-[-10%] w-[40%] h-[40%] bg-indigo-600/20 blur-[120px] rounded-full" />
            <div className="absolute bottom-[-10%] left-[-10%] w-[40%] h-[40%] bg-emerald-600/20 blur-[120px] rounded-full" />

            {/* Animated Grid Pattern */}
            <div className="absolute inset-0 z-0 opacity-20" style={{
                backgroundImage: 'radial-gradient(#ffffff 1px, transparent 1px)',
                backgroundSize: '40px 40px'
            }} />

            <div className="relative z-10 w-full max-w-[500px] p-8 md:p-4">
                <div className="bg-white/5 backdrop-blur-2xl border border-white/10 rounded-[2.5rem] p-8 md:p-10 shadow-2xl">
                    {/* Header */}
                    <div className="text-center mb-10">
                        <div className="inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-gradient-to-br from-indigo-600 to-emerald-600 mb-6 shadow-lg shadow-indigo-500/20">
                            <span className="text-2xl font-black text-white italic">S</span>
                        </div>
                        <h1 className="text-3xl font-black text-white tracking-tight mb-2">Create Account</h1>
                        <p className="text-gray-400 font-medium">Join our service management platform today.</p>
                    </div>

                    {/* Role Selection */}
                    <div className="grid grid-cols-3 gap-3 mb-8">
                        {roles.map((r) => (
                            <button
                                key={r.id}
                                type="button"
                                onClick={() => setRole(r.id)}
                                className={`flex flex-col items-center justify-center gap-2 p-3 rounded-2xl border transition-all ${role === r.id
                                        ? `bg-${r.color}-500/20 border-${r.color}-500/50 text-white shadow-lg shadow-${r.color}-500/10`
                                        : 'bg-white/5 border-white/10 text-gray-500 hover:bg-white/10'
                                    }`}
                            >
                                <r.icon className={`w-5 h-5 ${role === r.id ? `text-${r.color}-400` : ''}`} />
                                <span className="text-[10px] font-black uppercase tracking-widest">{r.label}</span>
                            </button>
                        ))}
                    </div>

                    {/* Social Login */}
                    <div className="grid grid-cols-2 gap-4 mb-8">
                        <button className="flex items-center justify-center gap-3 px-4 py-3 bg-white/5 border border-white/10 rounded-2xl text-white font-bold hover:bg-white/10 transition-all text-sm">
                            <Chrome className="w-4 h-4 text-red-500" />
                            Google
                        </button>
                        <button className="flex items-center justify-center gap-3 px-4 py-3 bg-white/5 border border-white/10 rounded-2xl text-white font-bold hover:bg-white/10 transition-all text-sm">
                            <Github className="w-4 h-4" />
                            GitHub
                        </button>
                    </div>

                    {/* Form */}
                    <form onSubmit={handleSubmit} className="space-y-4">
                        <div className="space-y-2">
                            <label className="text-[10px] font-black text-gray-400 uppercase tracking-widest pl-1">Name</label>
                            <div className="relative group">
                                <User className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-500 group-focus-within:text-indigo-500 transition-colors" />
                                <input
                                    type="text"
                                    placeholder="John Doe"
                                    className="w-full bg-white/5 border border-white/10 rounded-2xl py-3 pl-11 pr-4 text-white placeholder:text-gray-600 focus:outline-none focus:ring-2 focus:ring-indigo-500/50 focus:border-indigo-500 transition-all text-sm"
                                    required
                                />
                            </div>
                        </div>

                        <div className="space-y-2">
                            <label className="text-[10px] font-black text-gray-400 uppercase tracking-widest pl-1">Email</label>
                            <div className="relative group">
                                <Mail className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-500 group-focus-within:text-indigo-500 transition-colors" />
                                <input
                                    type="email"
                                    placeholder="name@example.com"
                                    className="w-full bg-white/5 border border-white/10 rounded-2xl py-3 pl-11 pr-4 text-white placeholder:text-gray-600 focus:outline-none focus:ring-2 focus:ring-indigo-500/50 focus:border-indigo-500 transition-all text-sm"
                                    required
                                />
                            </div>
                        </div>

                        <div className="space-y-2">
                            <label className="text-[10px] font-black text-gray-400 uppercase tracking-widest pl-1">Password</label>
                            <div className="relative group">
                                <Lock className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-500 group-focus-within:text-indigo-500 transition-colors" />
                                <input
                                    type={showPassword ? "text" : "password"}
                                    placeholder="••••••••"
                                    className="w-full bg-white/5 border border-white/10 rounded-2xl py-3 pl-11 pr-11 text-white placeholder:text-gray-600 focus:outline-none focus:ring-2 focus:ring-indigo-500/50 focus:border-indigo-500 transition-all text-sm"
                                    required
                                />
                                <button
                                    type="button"
                                    onClick={() => setShowPassword(!showPassword)}
                                    className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-500 hover:text-white"
                                >
                                    {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                                </button>
                            </div>
                        </div>

                        <div className="flex items-start gap-3 pl-1 mb-4 mt-2">
                            <div className="pt-1">
                                <input type="checkbox" className="w-4 h-4 rounded-lg bg-white/5 border-white/10 text-indigo-500 focus:ring-indigo-500/50" id="terms" required />
                            </div>
                            <label htmlFor="terms" className="text-xs font-bold text-gray-400 cursor-pointer select-none leading-relaxed">
                                I agree to the <Link href="#" className="text-white hover:underline">Terms</Link> and <Link href="#" className="text-white hover:underline">Privacy</Link>
                            </label>
                        </div>

                        <button
                            type="submit"
                            disabled={isLoading}
                            className="w-full bg-gradient-to-r from-indigo-600 to-emerald-600 text-white font-black py-4 rounded-2xl shadow-xl shadow-indigo-500/20 hover:shadow-indigo-500/40 hover:scale-[1.02] active:scale-[0.98] transition-all flex items-center justify-center gap-2 group disabled:opacity-70"
                        >
                            {isLoading ? (
                                <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                            ) : (
                                <>
                                    Join as {role.charAt(0).toUpperCase() + role.slice(1)}
                                    <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                                </>
                            )}
                        </button>
                    </form>

                    {/* Footer */}
                    <div className="mt-8 text-center text-sm">
                        <p className="text-gray-400">
                            Already have an account?{' '}
                            <Link href="/login" className="text-indigo-500 font-black hover:text-indigo-400">
                                Sign in
                            </Link>
                        </p>
                    </div>
                </div>
            </div>
        </div>
    );
}
