
'use client';

import React, { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import MainLayout from '@/components/layout/MainLayout';
import KPICard from '@/components/ui/KPICard';
import { useUser } from '@/contexts/UserContext';
import {
    ClipboardList,
    Hourglass,
    CheckCircle2,
    Zap,
    LayoutGrid,
    List,
    MessageSquare,
    ChevronRight,
    RefreshCw,
    Search,
    Wrench,
    Activity,
    Timer,
    History
} from 'lucide-react';
import {
    AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer,
    BarChart, Bar, Cell
} from 'recharts';
import StatusBadge from '@/components/ui/StatusBadge';
import { cn } from '@/lib/utils';
import Link from 'next/link';

export default function TechnicianDashboard() {
    const { role, user } = useUser();
    const [data, setData] = useState<any>(null);
    const [isLoading, setIsLoading] = useState(true);

    const fetchTechStats = async () => {
        if (!user?.staffId) return;
        setIsLoading(true);
        try {
            const res = await fetch(`/api/dashboard/stats?staffId=${user.staffId}`);
            if (!res.ok) throw new Error('API Sync Delay');
            const result = await res.json();
            setData(result);
        } catch (error) {
            console.error("Tech Sync Error:", error);
            setData({
                metrics: { active: 0, resolved: 0, pendingInfo: 0, efficiency: '0h' },
                recentRequests: [],
                workloadData: []
            });
        } finally {
            setIsLoading(false);
        }
    };

    useEffect(() => {
        fetchTechStats();
    }, [user?.staffId]);

    if (isLoading) {
        return (
            <MainLayout>
                <div className="flex flex-col items-center justify-center min-h-[60vh] gap-8">
                    <div className="relative">
                        <div className="w-24 h-24 rounded-[2rem] border-4 border-green-500/20 animate-pulse" />
                        <RefreshCw className="w-10 h-10 text-green-600 animate-spin absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2" />
                    </div>
                    <div className="text-center">
                        <p className="text-lg font-black text-slate-900 tracking-tighter uppercase italic">Initializing Tech Matrix</p>
                        <p className="text-[10px] font-bold text-slate-400 uppercase tracking-[0.4em] mt-2">Authenticating Unit ID...</p>
                    </div>
                </div>
            </MainLayout>
        );
    }

    const { metrics, recentRequests, workloadData } = data || { metrics: { active: 0, resolved: 0, pendingInfo: 0, efficiency: '2.5h' }, recentRequests: [], workloadData: [] };

    // Simulated historical performance
    const performanceData = [
        { name: 'Mon', resolved: 6 }, { name: 'Tue', resolved: 8 },
        { name: 'Wed', resolved: 5 }, { name: 'Thu', resolved: 9 },
        { name: 'Fri', resolved: 7 },
    ];

    return (
        <MainLayout>
            {/* Header */}
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-8 mb-12">
                <div>
                    <div className="flex items-center gap-3 mb-4">
                        <div className="w-12 h-12 bg-green-600 rounded-2xl flex items-center justify-center text-white shadow-xl shadow-green-500/20">
                            <Wrench className="w-6 h-6" />
                        </div>
                        <h1 className="text-4xl font-black text-slate-900 tracking-tighter uppercase italic">Unit Workbench</h1>
                    </div>
                    <p className="text-slate-500 font-bold uppercase text-[10px] tracking-widest pl-1">Live Maintenance Stream</p>
                </div>
                <div className="flex items-center gap-4">
                    <button onClick={fetchTechStats} className="p-4 bg-white border border-slate-100 rounded-2xl text-slate-400 hover:text-green-600 transition-all active:scale-95 shadow-lg shadow-slate-200/50">
                        <RefreshCw className="w-5 h-5" />
                    </button>
                    <Link href="/requests" className="px-8 py-4 bg-slate-900 text-white rounded-2xl text-xs font-black uppercase tracking-widest shadow-xl shadow-slate-900/10 hover:bg-green-600 transition-all flex items-center gap-3">
                        <ClipboardList className="w-5 h-5" />
                        Access Queue
                    </Link>
                </div>
            </div>

            {/* KPI Grid */}
            <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
                <KPICard
                    label="Assigned Today"
                    value={metrics.active.toString()}
                    icon={Wrench}
                    color="green"
                    className="shadow-xl bg-white p-10 rounded-[2.5rem]"
                />
                <KPICard
                    label="Active Logic"
                    value="8"
                    icon={Activity}
                    color="green"
                    className="shadow-xl bg-white p-10 rounded-[2.5rem]"
                />
                <KPICard
                    label="Resolved (Mo)"
                    value={metrics.resolved.toString()}
                    icon={CheckCircle2}
                    color="green"
                    className="shadow-xl bg-white p-10 rounded-[2.5rem]"
                />
                <KPICard
                    label="Avg Response"
                    value={metrics.efficiency}
                    icon={Timer}
                    color="green"
                    className="shadow-xl bg-white p-10 rounded-[2.5rem]"
                />
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-12 mt-12">
                {/* Performance Chart */}
                <div className="lg:col-span-2 bg-white rounded-[3rem] border border-slate-100 shadow-2xl shadow-slate-200/40 overflow-hidden flex flex-col">
                    <div className="p-10 border-b border-slate-50 flex items-center justify-between">
                        <div>
                            <h3 className="text-xl font-black text-slate-900 tracking-tighter uppercase italic">Weekly Throughput</h3>
                            <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mt-1">Personnel Efficiency Matrix</p>
                        </div>
                    </div>
                    <div className="p-10 h-[400px]">
                        <ResponsiveContainer width="100%" height="100%">
                            <BarChart data={performanceData}>
                                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                                <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{ fontSize: 10, fill: '#64748b', fontWeight: 900 }} dy={10} />
                                <YAxis axisLine={false} tickLine={false} tick={{ fontSize: 10, fill: '#64748b', fontWeight: 900 }} dx={-10} />
                                <Tooltip
                                    cursor={{ fill: '#f8fafc', radius: 12 }}
                                    contentStyle={{ borderRadius: '24px', border: 'none', boxShadow: '0 25px 50px -12px rgb(0 0 0 / 0.15)' }}
                                />
                                <Bar dataKey="resolved" fill="#15803d" radius={[12, 12, 0, 0]} barSize={40} />
                            </BarChart>
                        </ResponsiveContainer>
                    </div>
                </div>

                {/* Assignments List */}
                <div className="bg-white p-10 rounded-[3rem] border border-slate-100 shadow-2xl shadow-slate-200/40 flex flex-col">
                    <div className="flex items-center gap-4 mb-12">
                        <div className="w-14 h-14 bg-slate-900 rounded-[1.5rem] flex items-center justify-center text-white shadow-xl shadow-slate-900/20">
                            <List className="w-6 h-6" />
                        </div>
                        <div>
                            <h3 className="text-lg font-black text-slate-900 uppercase tracking-tighter italic leading-none">Job Queue</h3>
                            <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mt-1.5">Immediate Unit Tasks</p>
                        </div>
                    </div>

                    <div className="space-y-6 flex-1">
                        {recentRequests.length > 0 ? recentRequests.slice(0, 5).map((req: any) => (
                            <div key={req.ServiceRequestID} className="p-6 border-l-4 border-l-green-600 bg-green-50/30 rounded-2xl group hover:bg-green-600 hover:text-white transition-all duration-500 cursor-pointer">
                                <div className="flex justify-between items-start mb-3">
                                    <span className={cn(
                                        "px-2 py-0.5 rounded-lg text-[8px] font-black uppercase tracking-widest bg-white text-green-700",
                                        req.PriorityLevel === 'Critical' ? "text-rose-600" : ""
                                    )}>
                                        {req.PriorityLevel} PRIORITY
                                    </span>
                                    <span className="text-[9px] font-black opacity-40 uppercase tracking-tighter">{req.ServiceRequestNo}</span>
                                </div>
                                <p className="font-black text-xs uppercase leading-tight italic truncate">{req.ServiceRequestTitle}</p>
                                <div className="flex items-center gap-2 mt-4 text-[8px] font-bold uppercase tracking-widest opacity-60">
                                    <Search className="w-3 h-3" />
                                    <span>LAB 301, 3rd FLOOR</span>
                                </div>
                            </div>
                        )) : (
                            <div className="flex flex-col items-center justify-center py-20 text-slate-300">
                                <History className="w-12 h-12 mb-4 opacity-20" />
                                <p className="text-[9px] font-black uppercase tracking-widest">Queue Vacuum Detected</p>
                            </div>
                        )}
                    </div>

                    <Link href="/requests" className="mt-12 py-5 w-full bg-slate-900 text-white rounded-2xl text-[10px] font-black uppercase tracking-[0.4em] text-center hover:bg-green-600 transition-all duration-500">
                        Synchronize All
                    </Link>
                </div>
            </div>
        </MainLayout>
    );
}
