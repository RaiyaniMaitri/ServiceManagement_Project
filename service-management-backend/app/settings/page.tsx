'use client';

import React, { useState } from 'react';
import MainLayout from '@/components/layout/MainLayout';
import {
    User,
    ShieldCheck,
    MapPin,
    Camera,
    Save,
    Globe,
    Mail,
    Phone,
    Lock,
    Eye,
    EyeOff
} from 'lucide-react';
import { cn } from '@/lib/utils';
import { campuses } from '@/lib/mockData';

export default function SettingsPage() {
    const [activeTab, setActiveTab] = useState<'profile' | 'account' | 'security'>('profile');
    const [showPassword, setShowPassword] = useState(false);

    return (
        <MainLayout>
            <div className="flex flex-col gap-8">
                <div>
                    <h1 className="text-3xl font-black text-gray-900 tracking-tight">System Settings</h1>
                    <p className="text-gray-500 font-medium">Manage your personal information, account preferences, and security.</p>
                </div>

                <div className="flex flex-col lg:flex-row gap-8">
                    {/* Settings Sidebar */}
                    <div className="w-full lg:w-72 shrink-0">
                        <div className="bg-white p-2 rounded-3xl border border-gray-100 shadow-sm space-y-1">
                            <button
                                onClick={() => setActiveTab('profile')}
                                className={cn(
                                    "w-full flex items-center gap-3 px-4 py-3 rounded-2xl text-sm font-bold transition-all",
                                    activeTab === 'profile' ? "bg-blue-600 text-white shadow-lg shadow-blue-200" : "text-gray-500 hover:bg-gray-50"
                                )}
                            >
                                <User className="w-5 h-5" />
                                Profile Settings
                            </button>
                            <button
                                onClick={() => setActiveTab('account')}
                                className={cn(
                                    "w-full flex items-center gap-3 px-4 py-3 rounded-2xl text-sm font-bold transition-all",
                                    activeTab === 'account' ? "bg-blue-600 text-white shadow-lg shadow-blue-200" : "text-gray-500 hover:bg-gray-50"
                                )}
                            >
                                <MapPin className="w-5 h-5" />
                                Account & Campus
                            </button>
                            <button
                                onClick={() => setActiveTab('security')}
                                className={cn(
                                    "w-full flex items-center gap-3 px-4 py-3 rounded-2xl text-sm font-bold transition-all",
                                    activeTab === 'security' ? "bg-blue-600 text-white shadow-lg shadow-blue-200" : "text-gray-500 hover:bg-gray-50"
                                )}
                            >
                                <ShieldCheck className="w-5 h-5" />
                                Security & Privacy
                            </button>
                        </div>
                    </div>

                    {/* Settings Content */}
                    <div className="flex-1">
                        {activeTab === 'profile' && (
                            <div className="bg-white p-8 rounded-3xl border border-gray-100 shadow-sm space-y-8 animate-in fade-in slide-in-from-right-4 duration-300">
                                <div className="flex flex-col md:flex-row gap-8 items-start">
                                    <div className="relative group">
                                        <div className="w-32 h-32 rounded-3xl bg-gradient-to-tr from-blue-600 to-indigo-600 flex items-center justify-center text-white text-4xl font-black shadow-xl shadow-blue-100">
                                            JD
                                        </div>
                                        <button className="absolute -bottom-2 -right-2 p-2.5 bg-white rounded-xl border border-gray-100 shadow-lg group-hover:scale-110 transition-transform text-blue-600">
                                            <Camera className="w-5 h-5" />
                                        </button>
                                    </div>
                                    <div className="flex-1 space-y-6">
                                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                            <div className="space-y-2">
                                                <label className="text-xs font-black text-gray-400 uppercase tracking-widest">Full Name</label>
                                                <div className="relative">
                                                    <User className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                                                    <input type="text" defaultValue="John Doe" className="w-full bg-gray-50 border-none rounded-2xl py-3 pl-11 pr-4 text-sm font-bold focus:ring-2 focus:ring-blue-100 outline-none" />
                                                </div>
                                            </div>
                                            <div className="space-y-2">
                                                <label className="text-xs font-black text-gray-400 uppercase tracking-widest">Email Address</label>
                                                <div className="relative">
                                                    <Mail className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                                                    <input type="email" defaultValue="john.doe@enterprise.com" className="w-full bg-gray-50 border-none rounded-2xl py-3 pl-11 pr-4 text-sm font-bold focus:ring-2 focus:ring-blue-100 outline-none" />
                                                </div>
                                            </div>
                                            <div className="space-y-2">
                                                <label className="text-xs font-black text-gray-400 uppercase tracking-widest">Mobile Number</label>
                                                <div className="relative">
                                                    <Phone className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                                                    <input type="tel" defaultValue="+1 (555) 000-0000" className="w-full bg-gray-50 border-none rounded-2xl py-3 pl-11 pr-4 text-sm font-bold focus:ring-2 focus:ring-blue-100 outline-none" />
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                </div>

                                <div className="pt-8 border-t border-gray-50 flex justify-end gap-3">
                                    <button className="px-6 py-2.5 rounded-xl font-bold text-gray-500 hover:bg-gray-50 transition-all">Discard</button>
                                    <button className="flex items-center gap-2 px-8 py-2.5 bg-blue-600 rounded-xl font-bold text-white hover:bg-blue-700 transition-all shadow-lg shadow-blue-200">
                                        <Save className="w-4 h-4" />
                                        Save Changes
                                    </button>
                                </div>
                            </div>
                        )}

                        {activeTab === 'account' && (
                            <div className="bg-white p-8 rounded-3xl border border-gray-100 shadow-sm space-y-8 animate-in fade-in slide-in-from-right-4 duration-300">
                                <div className="space-y-6">
                                    <div className="space-y-2">
                                        <label className="text-xs font-black text-gray-400 uppercase tracking-widest">Primary Campus</label>
                                        <div className="relative">
                                            <Globe className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                                            <select className="w-full bg-gray-50 border-none rounded-2xl py-3.5 pl-11 pr-4 text-sm font-bold focus:ring-2 focus:ring-blue-100 transition-all outline-none appearance-none">
                                                {campuses.map(campus => (
                                                    <option key={campus.id} value={campus.id}>{campus.name}</option>
                                                ))}
                                            </select>
                                        </div>
                                    </div>
                                    <div className="p-6 bg-blue-50/50 border border-blue-100 rounded-3xl">
                                        <div className="flex items-center gap-3 mb-3">
                                            <div className="p-2 bg-blue-600 rounded-lg">
                                                <MapPin className="w-4 h-4 text-white" />
                                            </div>
                                            <h4 className="text-sm font-black text-blue-900">Campus Notification</h4>
                                        </div>
                                        <p className="text-xs text-blue-700 leading-relaxed font-semibold">
                                            Changing your primary campus will update your default service desk team and may affect the availability of certain service types. This change will take effect immediately.
                                        </p>
                                    </div>
                                </div>

                                <div className="pt-8 border-t border-gray-50 flex justify-end">
                                    <button className="flex items-center gap-2 px-8 py-2.5 bg-blue-600 rounded-xl font-bold text-white hover:bg-blue-700 transition-all shadow-lg shadow-blue-200">
                                        <Save className="w-4 h-4" />
                                        Apply Preference
                                    </button>
                                </div>
                            </div>
                        )}

                        {activeTab === 'security' && (
                            <div className="bg-white p-8 rounded-3xl border border-gray-100 shadow-sm space-y-8 animate-in fade-in slide-in-from-right-4 duration-300">
                                <div className="space-y-6">
                                    <div className="space-y-2">
                                        <label className="text-xs font-black text-gray-400 uppercase tracking-widest">Current Password</label>
                                        <div className="relative">
                                            <Lock className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                                            <input type={showPassword ? "text" : "password"} className="w-full bg-gray-50 border-none rounded-2xl py-3 pl-11 pr-12 text-sm font-bold focus:ring-2 focus:ring-blue-100 outline-none" />
                                            <button
                                                type="button"
                                                onClick={() => setShowPassword(!showPassword)}
                                                className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 hover:text-blue-600 transition-colors"
                                            >
                                                {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                                            </button>
                                        </div>
                                    </div>
                                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                        <div className="space-y-2">
                                            <label className="text-xs font-black text-gray-400 uppercase tracking-widest">New Password</label>
                                            <input type="password" placeholder="••••••••" className="w-full bg-gray-50 border-none rounded-2xl py-3 px-4 text-sm font-bold focus:ring-2 focus:ring-blue-100 outline-none" />
                                        </div>
                                        <div className="space-y-2">
                                            <label className="text-xs font-black text-gray-400 uppercase tracking-widest">Confirm Password</label>
                                            <input type="password" placeholder="••••••••" className="w-full bg-gray-50 border-none rounded-2xl py-3 px-4 text-sm font-bold focus:ring-2 focus:ring-blue-100 outline-none" />
                                        </div>
                                    </div>
                                </div>

                                <div className="pt-8 border-t border-gray-50 flex justify-between items-center">
                                    <div className="flex items-center gap-2 text-emerald-600">
                                        <ShieldCheck className="w-4 h-4" />
                                        <span className="text-xs font-bold">Two-Factor Authentication is Active</span>
                                    </div>
                                    <button className="flex items-center gap-2 px-8 py-2.5 bg-blue-600 rounded-xl font-bold text-white hover:bg-blue-700 transition-all shadow-lg shadow-blue-200">
                                        Update Security
                                    </button>
                                </div>
                            </div>
                        )}
                    </div>
                </div>
            </div>
        </MainLayout>
    );
}
