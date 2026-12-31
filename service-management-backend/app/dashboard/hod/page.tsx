
'use client';

import React, { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import MainLayout from '@/components/layout/MainLayout';
import KPICard from '@/components/ui/KPICard';
import { useUser } from '@/contexts/UserContext';
import {
    ClipboardList,
    Clock,
    CheckCircle2,
    AlertCircle,
    TrendingUp,
    Filter,
    Calendar,
    ShieldCheck,
    RefreshCw,
    Users,
    Building,
    Award,
    FileText,
    Activity
} from 'lucide-react';
import {
    AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer,
    BarChart, Bar, PieChart, Pie, Cell, Legend
} from 'recharts';
import StatusBadge from '@/components/ui/StatusBadge';
import { cn } from '@/lib/utils';
import Link from 'next/link';

export default function HODDashboard() {
    const { role } = useUser();
    const [data, setData] = useState<any>(null);
    const [isLoading, setIsLoading] = useState(true);

    const fetchStats = async () => {
        setIsLoading(true);
        try {
            const res = await fetch('/api/dashboard/stats');
            if (!res.ok) throw new Error('API Sync Delay');
            const result = await res.json();
            setData(result);
        } catch (error) {
            console.error("HOD Stats Error:", error);
            setData({
                metrics: { total: 0, pending: 0, resolved: 0, slaBreached: 0 },
                deptDistribution: [],
                statusDistribution: [],
                recentRequests: []
            });
        } finally {
            setIsLoading(false);
        }
    };

    useEffect(() => {
        fetchStats();
    }, []);

    if (isLoading) {
        return (
            <MainLayout>
                <div className="flex flex-col items-center justify-center min-h-[60vh] gap-8">
                    <div className="relative">
                        <div className="w-24 h-24 rounded-[2rem] border-4 border-green-500/20 animate-pulse" />
                        <RefreshCw className="w-10 h-10 text-green-600 animate-spin absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2" />
                    </div>
                    <div className="text-center">
                        <p className="text-lg font-black text-slate-900 tracking-tighter uppercase italic">Compiling Global Matrix</p>
                        <p className="text-[10px] font-bold text-slate-400 uppercase tracking-[0.4em] mt-2">Aggregating Cross-Unit Data...</p>
                    </div>
                </div>
            </MainLayout>
        );
    }

    const { metrics, deptDistribution, statusDistribution, recentRequests } = data;

    const barData = deptDistribution.map((d: any) => {
        const totalRequests = d.servicerequesttype?.reduce((acc: number, rt: any) => acc + (rt._count?.servicerequest || 0), 0) || 0;
        return {
            name: d.ServiceDeptName.split(' ')[0],
            count: totalRequests
        };
    });

    const pieData = statusDistribution.map((s: any, i: number) => ({
        name: s.ServiceRequestStatusName,
        value: s._count.servicerequest || 1,
        color: ['#15803d', '#166534', '#22c55e', '#4ade80', '#064e3b'][i % 5]
    }));

    const areaData = [
        { name: 'Jan', requests: 45 }, { name: 'Feb', requests: 52 },
        { name: 'Mar', requests: 48 }, { name: 'Apr', requests: 63 },
        { name: 'May', requests: 55 }, { name: 'Jun', requests: 67 }
    ];

    return (
        <MainLayout>
            {/* Header */}
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-8 mb-12">
                <div>
                    <h1 className="text-5xl font-black text-slate-900 tracking-tighter uppercase italic leading-none">Command Center</h1>
                    <p className="text-slate-400 font-bold uppercase text-[10px] tracking-[0.3em] mt-4 pl-1">Global Operational Oversight</p>
                </div>
                <div className="flex items-center gap-4">
                    <button onClick={fetchStats} className="p-4 bg-white border border-slate-100 rounded-2xl text-slate-400 hover:text-green-600 transition-all active:scale-95 shadow-xl shadow-slate-200/50">
                        <RefreshCw className="w-5 h-5" />
                    </button>
                    <button className="flex items-center gap-3 px-8 py-4 bg-slate-900 text-white rounded-2xl text-[10px] font-black uppercase tracking-widest hover:bg-green-600 transition-all shadow-xl shadow-slate-900/10">
                        <TrendingUp className="w-4 h-4" />
                        Execute Report
                    </button>
                </div>
            </div>

            {/* Metrics Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-6 mb-12">
                <KPICard label="Total Signals" value={metrics.total.toString()} icon={FileText} color="green" className="shadow-xl bg-white p-8 rounded-[2rem]" />
                <KPICard label="Active Personnel" value="284" icon={Users} color="green" className="shadow-xl bg-white p-8 rounded-[2rem]" />
                <KPICard label="Logic Units" value="8" icon={Building} color="green" className="shadow-xl bg-white p-8 rounded-[2rem]" />
                <KPICard label="Unit Techs" value="45" icon={Wrench} color="green" className="shadow-xl bg-white p-8 rounded-[2rem]" />
                <KPICard label="Satisfaction" value="4.8" icon={Award} color="green" className="shadow-xl bg-white p-8 rounded-[2rem]" />
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 mb-12">
                {/* Velocity Chart */}
                <div className="bg-white p-10 rounded-[3rem] border border-slate-100 shadow-2xl shadow-slate-200/40">
                    <div className="flex items-center justify-between mb-12">
                        <div>
                            <h3 className="text-xl font-black text-slate-900 tracking-tighter uppercase italic">Signal Velocity</h3>
                            <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mt-1.5">System-Wide Operational Trends</p>
                        </div>
                        <div className="flex items-center gap-2 px-3 py-1.5 bg-green-50 rounded-xl text-green-700 font-black text-[9px] uppercase tracking-tighter border border-green-100">
                            <Activity className="w-3 h-3" />
                            Live Flux
                        </div>
                    </div>
                    <div className="h-[350px]">
                        <ResponsiveContainer width="100%" height="100%">
                            <AreaChart data={areaData}>
                                <defs>
                                    <linearGradient id="colorGreen" x1="0" y1="0" x2="0" y2="1">
                                        <stop offset="5%" stopColor="#16a34a" stopOpacity={0.2} />
                                        <stop offset="95%" stopColor="#16a34a" stopOpacity={0} />
                                    </linearGradient>
                                </defs>
                                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                                <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{ fontSize: 10, fill: '#64748b', fontWeight: 900 }} dy={10} />
                                <YAxis axisLine={false} tickLine={false} tick={{ fontSize: 10, fill: '#64748b', fontWeight: 900 }} dx={-10} />
                                <Tooltip
                                    contentStyle={{ borderRadius: '24px', border: 'none', boxShadow: '0 25px 50px -12px rgb(0 0 0 / 0.15)' }}
                                />
                                <Area type="monotone" dataKey="requests" stroke="#16a34a" strokeWidth={4} fillOpacity={1} fill="url(#colorGreen)" />
                            </AreaChart>
                        </ResponsiveContainer>
                    </div>
                </div>

                {/* Dept Distribution */}
                <div className="bg-white p-10 rounded-[3rem] border border-slate-100 shadow-2xl shadow-slate-200/40">
                    <div className="mb-12">
                        <h3 className="text-xl font-black text-slate-900 tracking-tighter uppercase italic">Unit Distribution</h3>
                        <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mt-1.5">Matrix Load Balancing</p>
                    </div>
                    <div className="h-[350px]">
                        <ResponsiveContainer width="100%" height="100%">
                            <PieChart>
                                <Pie
                                    data={pieData}
                                    innerRadius={80}
                                    outerRadius={110}
                                    paddingAngle={10}
                                    dataKey="value"
                                    stroke="none"
                                >
                                    {pieData.map((entry: any, index: number) => (
                                        <Cell key={`cell-${index}`} fill={entry.color} />
                                    ))}
                                </Pie>
                                <Tooltip
                                    contentStyle={{ borderRadius: '24px', border: 'none', boxShadow: '0 25px 50px -12px rgb(0 0 0 / 0.15)' }}
                                />
                                <Legend verticalAlign="bottom" height={36} iconType="circle" wrapperStyle={{ fontSize: '10px', fontWeight: 900, textTransform: 'uppercase', letterSpacing: '0.05em' }} />
                            </PieChart>
                        </ResponsiveContainer>
                    </div>
                </div>
            </div>

            {/* Activity Table */}
            <div className="bg-white rounded-[3rem] border border-slate-100 shadow-2xl shadow-slate-200/40 overflow-hidden mb-12">
                <div className="p-10 border-b border-slate-50 flex items-center justify-between bg-white relative z-10">
                    <div>
                        <h3 className="text-xl font-black text-slate-900 tracking-tighter uppercase italic">Live Operational Queue</h3>
                        <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mt-1.5">Unfiltered Signal Monitoring</p>
                    </div>
                    <Link href="/requests" className="px-6 py-3 bg-slate-50 text-slate-400 hover:bg-slate-900 hover:text-white rounded-xl text-[10px] font-black uppercase tracking-widest transition-all shadow-sm">
                        Access Matrix
                    </Link>
                </div>
                <div className="overflow-x-auto">
                    <table className="w-full text-left">
                        <thead>
                            <tr className="bg-slate-50/50">
                                <th className="px-10 py-6 text-[9px] font-black text-slate-400 uppercase tracking-widest">Signal ID</th>
                                <th className="px-10 py-6 text-[9px] font-black text-slate-400 uppercase tracking-widest">Logic Thread</th>
                                <th className="px-10 py-6 text-[9px] font-black text-slate-400 uppercase tracking-widest text-center">Unit</th>
                                <th className="px-10 py-6 text-[9px] font-black text-slate-400 uppercase tracking-widest text-right px-12">Status</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-slate-50">
                            {recentRequests.map((req: any) => (
                                <tr key={req.ServiceRequestID} className="hover:bg-green-50/20 transition-all group cursor-pointer">
                                    <td className="px-10 py-8">
                                        <span className="text-[10px] font-black text-green-700 tracking-tighter bg-green-50 border border-green-100 px-3 py-1 rounded-xl shadow-sm">{req.ServiceRequestNo}</span>
                                    </td>
                                    <td className="px-10 py-8 max-w-xs">
                                        <p className="text-xs font-black text-slate-900 group-hover:text-green-700 transition-colors uppercase leading-tight line-clamp-1 italic">{req.ServiceRequestTitle}</p>
                                        <p className="text-[9px] text-slate-400 mt-2 uppercase font-bold tracking-widest opacity-60">Raised By: Personnel ID-{req.UserID}</p>
                                    </td>
                                    <td className="px-10 py-8 text-center">
                                        <span className="text-[10px] font-black text-slate-500 uppercase tracking-[0.2em]">{req.servicerequesttype?.servicedept?.ServiceDeptName.split(' ')[0] || 'GEN'}</span>
                                    </td>
                                    <td className="px-10 py-8 text-right px-12">
                                        <StatusBadge status={req.servicerequeststatus?.ServiceRequestStatusName} />
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </div>
        </MainLayout>
    );
}
import { Wrench } from 'lucide-react';
