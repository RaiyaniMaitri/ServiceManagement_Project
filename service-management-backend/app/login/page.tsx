'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { Mail, Lock, ArrowRight, Eye, EyeOff, Github, Chrome, UserCog, UserCircle, Briefcase } from 'lucide-react';
import { useUser } from '@/contexts/UserContext';

export default function LoginPage() {
    const router = useRouter();
    const { login, user } = useUser();
    const [showPassword, setShowPassword] = useState(false);
    const [isLoading, setIsLoading] = useState(false);
    const [role, setRole] = useState<'hod' | 'requestor' | 'technician'>('requestor');

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setIsLoading(true);
        // Simulate login and redirect based on role
        setTimeout(() => {
            setIsLoading(false);
            if (user?.role) {
                router.push(`/dashboard/${user.role}`);
            }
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
            <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-blue-600/20 blur-[120px] rounded-full" />
            <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-purple-600/20 blur-[120px] rounded-full" />

            {/* Animated Grid Pattern */}
            <div className="absolute inset-0 z-0 opacity-20" style={{
                backgroundImage: 'radial-gradient(#ffffff 1px, transparent 1px)',
                backgroundSize: '40px 40px'
            }} />

            <div className="relative z-10 w-full max-w-[450px] p-8 md:p-4">
                <div className="bg-white/5 backdrop-blur-2xl border border-white/10 rounded-[2.5rem] p-8 md:p-10 shadow-2xl">
                    {/* Header */}
                    <div className="text-center mb-10">
                        <div className="inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-gradient-to-br from-blue-600 to-indigo-600 mb-6 shadow-lg shadow-blue-500/20">
                            <span className="text-2xl font-black text-white italic">S</span>
                        </div>
                        <h1 className="text-3xl font-black text-white tracking-tight mb-2">Welcome Back</h1>
                        <p className="text-gray-400 font-medium">Please enter your details to sign in.</p>
                    </div>

                    {/* Role Selection */}
                    {/* Quick User Login */}
                    <div className="grid grid-cols-1 gap-3 mb-8">
                        <p className="text-[10px] font-black text-gray-400 uppercase tracking-widest text-center">Select Verified Persona</p>
                        <button
                            onClick={() => login({ userId: 1, name: 'HOD Admin', role: 'hod', staffId: null })}
                            className="flex items-center gap-4 p-4 rounded-2xl border border-indigo-500/20 bg-indigo-500/10 hover:bg-indigo-500/20 transition-all group text-left"
                            type="button"
                        >
                            <div className="w-10 h-10 rounded-xl bg-indigo-600 flex items-center justify-center text-white shadow-lg shadow-indigo-500/20 group-hover:scale-110 transition-transform">
                                <UserCog className="w-5 h-5" />
                            </div>
                            <div>
                                <p className="text-sm font-black text-white">HOD User</p>
                                <p className="text-[10px] text-indigo-200 uppercase tracking-wider font-bold">System Admin</p>
                            </div>
                            <ArrowRight className="w-4 h-4 text-indigo-400 ml-auto opacity-0 group-hover:opacity-100 transition-opacity" />
                        </button>

                        <button
                            onClick={() => login({ userId: 2, name: 'Tech Specialist', role: 'technician', staffId: 1 })}
                            className="flex items-center gap-4 p-4 rounded-2xl border border-purple-500/20 bg-purple-500/10 hover:bg-purple-500/20 transition-all group text-left"
                            type="button"
                        >
                            <div className="w-10 h-10 rounded-xl bg-purple-600 flex items-center justify-center text-white shadow-lg shadow-purple-500/20 group-hover:scale-110 transition-transform">
                                <Briefcase className="w-5 h-5" />
                            </div>
                            <div>
                                <p className="text-sm font-black text-white">Technician User</p>
                                <p className="text-[10px] text-purple-200 uppercase tracking-wider font-bold">Field Specialist</p>
                            </div>
                            <ArrowRight className="w-4 h-4 text-purple-400 ml-auto opacity-0 group-hover:opacity-100 transition-opacity" />
                        </button>

                        <button
                            onClick={() => login({ userId: 3, name: 'Requestor One', role: 'requestor', staffId: null })}
                            className="flex items-center gap-4 p-4 rounded-2xl border border-blue-500/20 bg-blue-500/10 hover:bg-blue-500/20 transition-all group text-left"
                            type="button"
                        >
                            <div className="w-10 h-10 rounded-xl bg-blue-600 flex items-center justify-center text-white shadow-lg shadow-blue-500/20 group-hover:scale-110 transition-transform">
                                <UserCircle className="w-5 h-5" />
                            </div>
                            <div>
                                <p className="text-sm font-black text-white">Requestor User</p>
                                <p className="text-[10px] text-blue-200 uppercase tracking-wider font-bold">Standard Access</p>
                            </div>
                            <ArrowRight className="w-4 h-4 text-blue-400 ml-auto opacity-0 group-hover:opacity-100 transition-opacity" />
                        </button>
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
                            <label className="text-[10px] font-black text-gray-400 uppercase tracking-widest pl-1">Email</label>
                            <div className="relative group">
                                <Mail className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-500 group-focus-within:text-blue-500 transition-colors" />
                                <input
                                    type="email"
                                    placeholder="name@example.com"
                                    className="w-full bg-white/5 border border-white/10 rounded-2xl py-3 pl-11 pr-4 text-white placeholder:text-gray-600 focus:outline-none focus:ring-2 focus:ring-blue-500/50 focus:border-blue-500 transition-all text-sm"
                                    required
                                />
                            </div>
                        </div>

                        <div className="space-y-2">
                            <div className="flex justify-between items-center pl-1 pr-1">
                                <label className="text-[10px] font-black text-gray-400 uppercase tracking-widest">Password</label>
                                <Link href="#" className="text-[10px] font-bold text-blue-500 hover:text-blue-400">Forgot?</Link>
                            </div>
                            <div className="relative group">
                                <Lock className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-500 group-focus-within:text-blue-500 transition-colors" />
                                <input
                                    type={showPassword ? "text" : "password"}
                                    placeholder="••••••••"
                                    className="w-full bg-white/5 border border-white/10 rounded-2xl py-3 pl-11 pr-11 text-white placeholder:text-gray-600 focus:outline-none focus:ring-2 focus:ring-blue-500/50 focus:border-blue-500 transition-all text-sm"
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

                        <button
                            type="submit"
                            disabled={isLoading}
                            className={`w-full bg-gradient-to-r from-blue-600 to-indigo-600 text-white font-black py-4 rounded-2xl shadow-xl shadow-blue-500/20 hover:shadow-blue-500/40 hover:scale-[1.02] active:scale-[0.98] transition-all flex items-center justify-center gap-2 group disabled:opacity-70 mt-4`}
                        >
                            {isLoading ? (
                                <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                            ) : (
                                <>
                                    Sign In as {role.charAt(0).toUpperCase() + role.slice(1)}
                                    <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                                </>
                            )}
                        </button>
                    </form>

                    {/* Footer */}
                    <div className="mt-8 text-center text-sm">
                        <p className="text-gray-400">
                            Don&apos;t have an account?{' '}
                            <Link href="/signup" className="text-blue-500 font-black hover:text-blue-400">
                                Sign up
                            </Link>
                        </p>
                    </div>
                </div>
            </div>
        </div>
    );
}
