'use client';

import React from 'react';
import MainLayout from '@/components/layout/MainLayout';
import {
    BarChart3,
    TrendingUp,
    PieChart as PieChartIcon,
    Download,
    Filter,
    ArrowUpRight,
    ArrowDownRight
} from 'lucide-react';
import { cn } from '@/lib/utils';
import {
    BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer,
    AreaChart, Area, PieChart, Pie, Cell, Legend
} from 'recharts';

const data = [
    { name: 'Mon', hardware: 40, software: 24, network: 24 },
    { name: 'Tue', hardware: 30, software: 13, network: 22 },
    { name: 'Wed', hardware: 20, software: 98, network: 22 },
    { name: 'Thu', hardware: 27, software: 39, network: 20 },
    { name: 'Fri', hardware: 18, software: 48, network: 21 },
    { name: 'Sat', hardware: 23, software: 38, network: 25 },
    { name: 'Sun', hardware: 34, software: 43, network: 21 },
];

const priorityData = [
    { name: 'High', value: 400, color: '#ef4444' },
    { name: 'Medium', value: 300, color: '#f59e0b' },
    { name: 'Low', value: 300, color: '#10b981' },
];

const resolutionData = [
    { week: 'W1', time: 2.5 },
    { week: 'W2', time: 3.2 },
    { week: 'W3', time: 2.1 },
    { week: 'W4', time: 1.8 },
    { week: 'W5', time: 2.4 },
];

export default function ReportsPage() {
    return (
        <MainLayout>
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                <div>
                    <h1 className="text-3xl font-black text-gray-900 tracking-tight">Intelligence & Reports</h1>
                    <p className="text-gray-500 font-medium">Analyze long-term trends and export operational data.</p>
                </div>
                <div className="flex items-center gap-3">
                    <button className="flex items-center gap-2 px-4 py-2 bg-white border border-gray-200 rounded-xl text-sm font-bold text-gray-600 hover:bg-gray-50 transition-all">
                        <Filter className="w-4 h-4" />
                        Filter View
                    </button>
                    <button className="flex items-center gap-2 px-6 py-2.5 bg-blue-600 rounded-xl text-sm font-bold text-white hover:bg-blue-700 transition-all shadow-lg shadow-blue-200">
                        <Download className="w-4 h-4" />
                        Export Data
                    </button>
                </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                {[
                    { label: 'Avg. Resolution Time', value: '2.4h', trend: '-12%', isUp: false, color: 'blue' },
                    { label: 'SLA Success Rate', value: '94.2%', trend: '+2.1%', isUp: true, color: 'emerald' },
                    { label: 'Technician Load', value: '8.4', trend: '+0.5', isUp: true, color: 'amber' },
                    { label: 'Customer CSAT', value: '4.8/5', trend: '+0.2', isUp: true, color: 'indigo' },
                ].map((stat, i) => (
                    <div key={i} className="bg-white p-6 rounded-3xl border border-gray-100 shadow-sm">
                        <p className="text-xs font-black text-gray-400 uppercase tracking-widest mb-2">{stat.label}</p>
                        <div className="flex items-end justify-between">
                            <p className="text-3xl font-black text-gray-900">{stat.value}</p>
                            <div className={cn(
                                "flex items-center gap-1 text-xs font-black px-2 py-1 rounded-lg",
                                stat.isUp ? "bg-emerald-50 text-emerald-600" : "bg-blue-50 text-blue-600"
                            )}>
                                {stat.isUp ? <ArrowUpRight className="w-3 h-3" /> : <ArrowDownRight className="w-3 h-3" />}
                                {stat.trend}
                            </div>
                        </div>
                    </div>
                ))}
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                {/* Request Trends */}
                <div className="bg-white p-8 rounded-3xl border border-gray-100 shadow-sm flex flex-col">
                    <div className="flex items-center justify-between mb-8">
                        <h3 className="text-lg font-bold text-gray-900 flex items-center gap-2">
                            <BarChart3 className="w-5 h-5 text-blue-600" />
                            Request Type Distribution
                        </h3>
                        <select className="text-xs font-bold text-gray-400 bg-transparent border-none focus:ring-0 cursor-pointer">
                            <option>Last 7 Days</option>
                            <option>Last 30 Days</option>
                        </select>
                    </div>
                    <div className="h-[300px] w-full">
                        <ResponsiveContainer width="100%" height="100%">
                            <BarChart data={data}>
                                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f0f0f0" />
                                <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{ fontSize: 12, fill: '#94a3b8' }} />
                                <YAxis axisLine={false} tickLine={false} tick={{ fontSize: 12, fill: '#94a3b8' }} />
                                <Tooltip
                                    cursor={{ fill: '#f8fafc' }}
                                    contentStyle={{ borderRadius: '16px', border: 'none', boxShadow: '0 10px 15px -3px rgb(0 0 0 / 0.1)' }}
                                />
                                <Legend iconType="circle" />
                                <Bar dataKey="hardware" fill="#3b82f6" radius={[4, 4, 0, 0]} />
                                <Bar dataKey="software" fill="#6366f1" radius={[4, 4, 0, 0]} />
                                <Bar dataKey="network" fill="#10b981" radius={[4, 4, 0, 0]} />
                            </BarChart>
                        </ResponsiveContainer>
                    </div>
                </div>

                {/* Resolution Quality */}
                <div className="bg-white p-8 rounded-3xl border border-gray-100 shadow-sm flex flex-col">
                    <div className="flex items-center justify-between mb-8">
                        <h3 className="text-lg font-bold text-gray-900 flex items-center gap-2">
                            <TrendingUp className="w-5 h-5 text-emerald-600" />
                            Resolution Speed Trend
                        </h3>
                    </div>
                    <div className="h-[300px] w-full">
                        <ResponsiveContainer width="100%" height="100%">
                            <AreaChart data={resolutionData}>
                                <defs>
                                    <linearGradient id="colorTime" x1="0" y1="0" x2="0" y2="1">
                                        <stop offset="5%" stopColor="#10b981" stopOpacity={0.1} />
                                        <stop offset="95%" stopColor="#10b981" stopOpacity={0} />
                                    </linearGradient>
                                </defs>
                                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f0f0f0" />
                                <XAxis dataKey="week" axisLine={false} tickLine={false} tick={{ fontSize: 12, fill: '#94a3b8' }} />
                                <YAxis axisLine={false} tickLine={false} tick={{ fontSize: 12, fill: '#94a3b8' }} />
                                <Tooltip
                                    contentStyle={{ borderRadius: '16px', border: 'none', boxShadow: '0 10px 15px -3px rgb(0 0 0 / 0.1)' }}
                                />
                                <Area type="monotone" dataKey="time" stroke="#10b981" strokeWidth={3} fillOpacity={1} fill="url(#colorTime)" />
                            </AreaChart>
                        </ResponsiveContainer>
                    </div>
                </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                {/* Priority Breakdown */}
                <div className="bg-white p-8 rounded-3xl border border-gray-100 shadow-sm">
                    <h3 className="text-lg font-bold text-gray-900 mb-8 flex items-center gap-2">
                        <PieChartIcon className="w-5 h-5 text-amber-500" />
                        Priority Breakdown
                    </h3>
                    <div className="h-[250px] w-full">
                        <ResponsiveContainer width="100%" height="100%">
                            <PieChart>
                                <Pie
                                    data={priorityData}
                                    innerRadius={60}
                                    outerRadius={80}
                                    paddingAngle={5}
                                    dataKey="value"
                                >
                                    {priorityData.map((entry, index) => (
                                        <Cell key={`cell-${index}`} fill={entry.color} />
                                    ))}
                                </Pie>
                                <Tooltip />
                                <Legend verticalAlign="bottom" height={36} />
                            </PieChart>
                        </ResponsiveContainer>
                    </div>
                </div>

                {/* Executive Summary */}
                <div className="lg:col-span-2 bg-gradient-to-br from-gray-900 to-gray-800 p-10 rounded-[2.5rem] text-white shadow-xl flex flex-col justify-center">
                    <h3 className="text-2xl font-black mb-6">Executive Insight</h3>
                    <p className="text-gray-400 font-medium leading-relaxed mb-8">
                        This month shows a <span className="text-emerald-400 font-bold">15% improvement</span> in overall resolution speed across all departments. Software-related issues spiked on Wednesday, suggesting a potential system-wide update impact. Recommend increasing technician availability for the upcoming server migration window.
                    </p>
                    <div className="flex flex-wrap gap-4">
                        <button className="flex items-center gap-2 px-6 py-3 bg-white text-gray-900 rounded-2xl font-bold hover:bg-gray-100 transition-all">
                            Full Breakdown
                        </button>
                        <button className="flex items-center gap-2 px-6 py-3 bg-white/10 text-white rounded-2xl font-bold hover:bg-white/20 transition-all backdrop-blur-sm border border-white/10">
                            Schedule Email Report
                        </button>
                    </div>
                </div>
            </div>
        </MainLayout>
    );
}
