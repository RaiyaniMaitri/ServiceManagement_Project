
'use client';

import React, { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import MainLayout from '@/components/layout/MainLayout';
import KPICard from '@/components/ui/KPICard';
import { useUser } from '@/contexts/UserContext';
import {
    PlusCircle,
    ClipboardList,
    CheckCircle2,
    Clock,
    ArrowRight,
    MessageSquare,
    FileText,
    History,
    RefreshCw,
    Search,
    ShieldCheck,
    Zap,
    Activity,
    Timer
} from 'lucide-react';
import StatusBadge from '@/components/ui/StatusBadge';
import CreateRequestModal from '@/components/modals/CreateRequestModal';
import { cn } from '@/lib/utils';
import Link from 'next/link';

export default function RequestorDashboard() {
    const { role, user } = useUser();
    const [data, setData] = useState<any>(null);
    const [isLoading, setIsLoading] = useState(true);
    const [isModalOpen, setIsModalOpen] = useState(false);

    const fetchUserStats = async () => {
        if (!user?.userId) return;
        setIsLoading(true);
        try {
            const res = await fetch(`/api/dashboard/stats?userId=${user.userId}`);
            if (!res.ok) throw new Error('API Sync Delay');
            const result = await res.json();
            setData(result);
        } catch (error) {
            console.error("Dashboard Sync Error:", error);
            setData({
                metrics: { active: 0, resolved: 0, efficiency: "Synchronizing" },
                recentRequests: [],
                activities: []
            });
        } finally {
            setIsLoading(false);
        }
    };

    useEffect(() => {
        fetchUserStats();
    }, [user?.userId]);

    if (isLoading) {
        return (
            <MainLayout>
                <div className="flex flex-col items-center justify-center min-h-[60vh] gap-8">
                    <div className="relative">
                        <div className="w-24 h-24 rounded-[2rem] border-4 border-green-500/20 animate-pulse" />
                        <RefreshCw className="w-10 h-10 text-green-600 animate-spin absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2" />
                    </div>
                    <div className="text-center">
                        <p className="text-lg font-black text-slate-900 tracking-tighter uppercase italic">Synchronizing Stream</p>
                        <p className="text-[10px] font-bold text-slate-400 uppercase tracking-[0.4em] mt-2">Connecting to Secure Matrix...</p>
                    </div>
                </div>
            </MainLayout>
        );
    }

    const { metrics, recentRequests, activities } = data || { metrics: { active: 0, resolved: 0, efficiency: '2.4h' }, recentRequests: [], activities: [] };

    return (
        <MainLayout>
            {/* Header / Hero */}
            <div className="relative rounded-[3rem] overflow-hidden bg-gradient-to-br from-green-600 to-green-800 p-12 mb-12 shadow-2xl shadow-green-900/20 group">
                <div className="absolute top-0 right-0 w-1/2 h-full bg-white/10 blur-[100px] pointer-events-none group-hover:translate-x-12 transition-transform duration-1000" />
                <div className="relative z-10 flex flex-col md:flex-row md:items-center justify-between gap-12 text-white">
                    <div>
                        <div className="flex items-center gap-3 mb-6">
                            <span className="px-3 py-1 bg-white/20 border border-white/30 rounded-full text-[9px] font-black tracking-[0.2em] text-white uppercase">User Session Verified</span>
                            <span className="w-1.5 h-1.5 rounded-full bg-green-400 animate-pulse shadow-[0_0_10px_#4ade80]" />
                        </div>
                        <h1 className="text-5xl font-black tracking-tighter uppercase italic leading-[0.9]">
                            Welcome Back, <br />
                            <span className="text-green-200">{user?.name?.split(' ')[0] || 'Operator'}</span>
                        </h1>
                        <p className="text-green-50/80 font-medium mt-6 max-w-sm leading-relaxed uppercase tracking-tight text-xs">
                            Operational status is optimal. You have {metrics.active} active service missions logged in the system.
                        </p>
                    </div>

                    <div className="flex flex-col sm:flex-row gap-4">
                        <button
                            onClick={() => setIsModalOpen(true)}
                            className="bg-white text-green-700 px-10 py-5 rounded-2xl font-black text-xs uppercase tracking-widest hover:bg-green-50 transition-all duration-500 shadow-xl shadow-black/10 active:scale-95 flex items-center justify-center gap-3 border border-transparent"
                        >
                            <PlusCircle className="w-5 h-5" />
                            Initialize Request
                        </button>
                    </div>
                </div>
            </div>

            {/* KPI Grid */}
            <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
                <KPICard
                    label="Active Missions"
                    value={metrics.active.toString()}
                    icon={ClipboardList}
                    color="green"
                    className="shadow-xl border-slate-50 bg-white p-10 rounded-[2.5rem] hover:scale-[1.02] transition-transform duration-500"
                />
                <KPICard
                    label="System Efficiency"
                    value={metrics.efficiency}
                    icon={Activity}
                    color="green"
                    className="shadow-xl border-slate-50 bg-white p-10 rounded-[2.5rem] hover:scale-[1.02] transition-transform duration-500"
                />
                <KPICard
                    label="Resolution Delta"
                    value="98.2%"
                    icon={ShieldCheck}
                    color="green"
                    className="shadow-xl border-slate-50 bg-white p-10 rounded-[2.5rem] hover:scale-[1.02] transition-transform duration-500"
                />
                <KPICard
                    label="Wait Time"
                    value="1.2h"
                    icon={Timer}
                    color="green"
                    className="shadow-xl border-slate-50 bg-white p-10 rounded-[2.5rem] hover:scale-[1.02] transition-transform duration-500"
                />
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-12 mt-12">
                {/* Main Content Area */}
                <div className="lg:col-span-2 space-y-12">
                    <div className="bg-white rounded-[3rem] border border-slate-100 shadow-2xl shadow-slate-200/40 overflow-hidden flex flex-col">
                        <div className="p-10 border-b border-slate-50 flex items-center justify-between">
                            <div>
                                <h3 className="text-xl font-black text-slate-900 tracking-tighter uppercase italic">Recent Mission Feed</h3>
                                <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mt-1">Live Operational Sync</p>
                            </div>
                            <Link href="/requests" className="w-12 h-12 rounded-2xl bg-slate-50 flex items-center justify-center text-slate-400 hover:bg-green-600 hover:text-white transition-all duration-500">
                                <ArrowRight className="w-6 h-6" />
                            </Link>
                        </div>

                        <div className="divide-y divide-slate-50">
                            {recentRequests.length > 0 ? recentRequests.map((req: any) => (
                                <div key={req.ServiceRequestID} className="p-10 flex items-start gap-8 transition-all hover:bg-green-50/20 group relative overflow-hidden">
                                    <div className="absolute left-0 top-0 w-1.5 h-full bg-green-600 transform -translate-x-full group-hover:translate-x-0 transition-transform duration-500" />

                                    <div className="w-16 h-16 rounded-[1.5rem] bg-slate-50 flex items-center justify-center shrink-0 border border-slate-100 group-hover:bg-green-600 group-hover:border-green-600 transition-all duration-500">
                                        <FileText className="w-7 h-7 text-slate-400 group-hover:text-white transition-colors duration-500" />
                                    </div>

                                    <div className="flex-1 min-w-0">
                                        <div className="flex items-center justify-between gap-4 mb-3">
                                            <h4 className="text-base font-black text-slate-900 group-hover:text-green-700 transition-colors uppercase tracking-tight truncate">
                                                {req.ServiceRequestNo}: {req.ServiceRequestTitle}
                                            </h4>
                                            <StatusBadge status={req.servicerequeststatus?.ServiceRequestStatusName} />
                                        </div>

                                        <div className="flex flex-wrap items-center gap-6 text-[10px] font-black text-slate-300 uppercase tracking-widest">
                                            <div className="flex items-center gap-2">
                                                <div className="w-1.5 h-1.5 rounded-full bg-green-500" />
                                                <span className="text-slate-500">{req.servicerequesttype?.ServiceRequestTypeName}</span>
                                            </div>
                                            <div className="flex items-center gap-2">
                                                <div className="w-1.5 h-1.5 rounded-full bg-rose-500/20" />
                                                <span className={cn(req.PriorityLevel === 'High' ? 'text-rose-600' : 'text-emerald-600')}>{req.PriorityLevel} PRIORITY</span>
                                            </div>
                                            <div className="ml-auto text-slate-400 italic">SYNCED {new Date(req.Created).toLocaleDateString()}</div>
                                        </div>
                                    </div>

                                    <Link
                                        href={`/requests/${req.ServiceRequestID}`}
                                        className="w-10 h-10 rounded-xl bg-slate-50 flex items-center justify-center text-slate-300 opacity-0 group-hover:opacity-100 transition-all hover:bg-slate-900 hover:text-white duration-500"
                                    >
                                        <ArrowRight className="w-4 h-4" />
                                    </Link>
                                </div>
                            )) : (
                                <div className="p-20 text-center flex flex-col items-center gap-4">
                                    <div className="w-20 h-20 rounded-[2rem] bg-slate-50 flex items-center justify-center text-slate-200 border-2 border-dashed border-slate-100">
                                        <History className="w-10 h-10" />
                                    </div>
                                    <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest leading-none">Scanning for active signals...</p>
                                </div>
                            )}
                        </div>
                    </div>
                </div>

                {/* Sidebar Info Area */}
                <div className="space-y-12">
                    <div className="bg-white p-10 rounded-[3rem] border border-slate-100 shadow-xl shadow-slate-200/40 flex flex-col">
                        <div className="flex items-center gap-4 mb-12">
                            <div className="w-14 h-14 bg-green-600 rounded-[1.5rem] flex items-center justify-center text-white shadow-xl shadow-green-600/20">
                                <Zap className="w-6 h-6" />
                            </div>
                            <div>
                                <h3 className="text-lg font-black text-slate-900 uppercase tracking-tighter italic leading-none">Activity Log</h3>
                                <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mt-1.5">Direct Matrix Thread</p>
                            </div>
                        </div>

                        <div className="space-y-10 relative before:absolute before:left-[19px] before:top-2 before:bottom-0 before:w-[2px] before:bg-slate-50 px-2">
                            {activities.length > 0 ? activities.map((activity: any) => (
                                <div key={activity.id} className="relative flex gap-8 pl-12 group">
                                    <div className="absolute left-0 top-1 w-10 h-10 rounded-[1rem] bg-white border-2 border-slate-50 flex items-center justify-center z-10 shadow-sm group-hover:border-green-100 group-hover:scale-110 transition-all duration-500">
                                        <div className="w-2 h-2 rounded-full bg-green-600 shadow-[0_0_8px_#16a34a]" />
                                    </div>
                                    <div className="flex-1 min-w-0">
                                        <div className="flex items-center justify-between mb-2">
                                            <p className="text-[10px] font-black text-slate-900 uppercase tracking-widest truncate">{activity.user}</p>
                                            <p className="text-[9px] text-green-600 font-bold uppercase shrink-0">{activity.requestNo}</p>
                                        </div>
                                        <p className="text-xs text-slate-500 leading-relaxed font-bold line-clamp-2 uppercase tracking-tight">{activity.message}</p>
                                        <p className="text-[8px] text-slate-300 font-black mt-3 uppercase tracking-[0.2em]">{new Date(activity.time).toLocaleTimeString()}</p>
                                    </div>
                                </div>
                            )) : (
                                <p className="text-[9px] font-black text-slate-300 uppercase tracking-widest text-center py-10 italic">Awaiting transmission...</p>
                            )}
                        </div>

                        <button className="mt-12 py-5 w-full bg-slate-50 rounded-2xl text-[10px] font-black text-slate-400 uppercase tracking-[0.4em] hover:bg-slate-900 hover:text-white transition-all duration-500 border border-transparent">
                            System Archive
                        </button>
                    </div>

                    <div className="bg-slate-900 p-10 rounded-[3rem] text-white shadow-2xl shadow-slate-900/40 relative overflow-hidden group border border-white/5">
                        <div className="absolute top-0 right-0 w-24 h-24 bg-green-500/10 blur-[40px] rounded-full group-hover:scale-150 transition-transform duration-1000" />
                        <div className="relative z-10 text-center">
                            <ShieldCheck className="w-16 h-16 text-green-500 mx-auto mb-8 animate-pulse" />
                            <h3 className="text-xl font-black uppercase tracking-tighter mb-4 italic">Security Node</h3>
                            <p className="text-slate-400 text-[10px] leading-relaxed font-bold uppercase tracking-[0.15em] border-t border-white/5 pt-6 italic">
                                All transmissions are encrypted and logged in the decentralized registry.
                            </p>
                        </div>
                    </div>
                </div>
            </div>

            <CreateRequestModal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} />
        </MainLayout>
    );
}
