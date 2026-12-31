'use client';

import React, { useState, useEffect } from 'react';
import MainLayout from '@/components/layout/MainLayout';
import {
    Plus,
    Search,
    RefreshCw,
    ChevronRight,
    Tag,
    ListTodo,
    Building2,
    Calendar,
    ArrowUpRight,
    Settings2,
    MoreVertical
} from 'lucide-react';
import { cn } from '@/lib/utils';

interface RequestType {
    ServiceRequestTypeID: number;
    ServiceRequestTypeName: string;
    Description: string | null;
    DefaultPriorityLevel: string | null;
    RequestTotal: number;
    servicedept: {
        ServiceDeptName: string;
    };
    servicetype: {
        ServiceTypeName: string;
    };
}

export default function RequestTypesPage() {
    const [requestTypes, setRequestTypes] = useState<RequestType[]>([]);
    const [isLoading, setIsLoading] = useState(true);
    const [searchTerm, setSearchTerm] = useState('');

    useEffect(() => {
        fetchRequestTypes();
    }, []);

    const fetchRequestTypes = async () => {
        setIsLoading(true);
        try {
            const res = await fetch('/api/masters/request-types');
            const data = await res.json();
            setRequestTypes(data);
        } catch (error) {
            console.error(error);
        } finally {
            setIsLoading(false);
        }
    };

    const filtered = requestTypes.filter(t =>
        t.ServiceRequestTypeName.toLowerCase().includes(searchTerm.toLowerCase()) ||
        t.servicedept.ServiceDeptName.toLowerCase().includes(searchTerm.toLowerCase())
    );

    return (
        <MainLayout>
            <div className="flex items-center justify-between gap-4 mb-8">
                <div>
                    <h1 className="text-3xl font-black text-gray-900 tracking-tight">Request Type Master</h1>
                    <p className="text-gray-500 font-medium">Configure granular service request categories and their default behaviors.</p>
                </div>
                <button className="flex items-center gap-2 px-6 py-2.5 bg-gray-900 rounded-xl text-sm font-bold text-white hover:bg-black transition-all shadow-lg active:scale-95">
                    <Plus className="w-5 h-5" />
                    New Request Category
                </button>
            </div>

            <div className="bg-white rounded-[2.5rem] border border-gray-100 shadow-sm overflow-hidden">
                <div className="p-6 border-b border-gray-50">
                    <div className="relative max-w-md w-full">
                        <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                        <input
                            type="text"
                            placeholder="Filter by type or department..."
                            className="w-full bg-gray-50 border-none rounded-2xl py-3 pl-11 pr-4 text-sm focus:ring-2 focus:ring-blue-100 outline-none"
                            value={searchTerm}
                            onChange={(e) => setSearchTerm(e.target.value)}
                        />
                    </div>
                </div>

                {isLoading ? (
                    <div className="p-20 flex flex-col items-center justify-center gap-4">
                        <RefreshCw className="w-8 h-8 text-black animate-spin" />
                        <p className="text-sm font-bold text-gray-400 uppercase tracking-widest">Indexing Categories...</p>
                    </div>
                ) : (
                    <div className="overflow-x-auto">
                        <table className="w-full text-left">
                            <thead>
                                <tr className="bg-gray-50/50 border-b border-gray-50">
                                    <th className="px-8 py-4 text-[10px] font-black text-gray-400 uppercase tracking-widest">Status</th>
                                    <th className="px-8 py-4 text-[10px] font-black text-gray-400 uppercase tracking-widest">Title & Context</th>
                                    <th className="px-8 py-4 text-[10px] font-black text-gray-400 uppercase tracking-widest">Routing</th>
                                    <th className="px-8 py-4 text-[10px] font-black text-gray-400 uppercase tracking-widest">Intelligence</th>
                                    <th className="px-8 py-4 text-[10px] font-black text-gray-400 uppercase tracking-widest text-right px-12">Action</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-gray-100">
                                {filtered.map((type) => (
                                    <tr key={type.ServiceRequestTypeID} className="group hover:bg-gray-50/30 transition-colors">
                                        <td className="px-8 py-6">
                                            <div className="w-2.5 h-2.5 rounded-full bg-emerald-500 shadow-lg shadow-emerald-500/20" />
                                        </td>
                                        <td className="px-8 py-6">
                                            <p className="text-sm font-black text-gray-900 group-hover:text-blue-600 transition-colors">{type.ServiceRequestTypeName}</p>
                                            <p className="text-[10px] font-bold text-gray-400 mt-0.5 uppercase tracking-tighter">SLA: {type.DefaultPriorityLevel === 'High' ? '4h' : '24h'}</p>
                                        </td>
                                        <td className="px-8 py-6">
                                            <div className="flex flex-col gap-1">
                                                <div className="flex items-center gap-2 text-xs font-bold text-gray-700">
                                                    <Building2 className="w-3.5 h-3.5 text-gray-400" />
                                                    {type.servicedept?.ServiceDeptName}
                                                </div>
                                                <div className="flex items-center gap-2 text-[10px] font-bold text-gray-400 uppercase tracking-tight">
                                                    <Tag className="w-3 h-3" />
                                                    {type.servicetype?.ServiceTypeName}
                                                </div>
                                            </div>
                                        </td>
                                        <td className="px-8 py-6">
                                            <div className="flex items-center gap-4">
                                                <div className="text-center">
                                                    <p className="text-lg font-black text-gray-900 leading-none">{type.RequestTotal}</p>
                                                    <p className="text-[9px] font-bold text-gray-400 uppercase mt-1">Total</p>
                                                </div>
                                                <div className="h-8 w-px bg-gray-100" />
                                                <div className="text-center">
                                                    <p className="text-lg font-black text-emerald-600 leading-none">98%</p>
                                                    <p className="text-[9px] font-bold text-gray-400 uppercase mt-1">Health</p>
                                                </div>
                                            </div>
                                        </td>
                                        <td className="px-8 py-6 text-right px-12">
                                            <button className="p-2.5 hover:bg-white border border-transparent hover:border-gray-100 rounded-xl transition-all text-gray-400 hover:text-gray-900">
                                                <Settings2 className="w-4 h-4" />
                                            </button>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                )}
            </div>
        </MainLayout>
    );
}
