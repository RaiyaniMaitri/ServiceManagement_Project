'use client';

import React, { useState, useEffect } from 'react';
import MainLayout from '@/components/layout/MainLayout';
import {
    RefreshCw,
    Plus,
    Search,
    Database,
    UserCheck,
    ArrowRight,
    Calendar,
    MoreVertical,
    History,
    AlertCircle,
    UserCog
} from 'lucide-react';
import { cn } from '@/lib/utils';

interface Mapping {
    ServiceRequestTypeWisePersonID: number;
    ServiceRequestTypeID: number;
    StaffID: number;
    FromDate: string;
    ToDate: string | null;
    Description: string | null;
    servicerequesttype: {
        ServiceRequestTypeName: string;
    };
    staff: {
        StaffName: string;
    };
}

export default function MappingMasterPage() {
    const [mappings, setMappings] = useState<Mapping[]>([]);
    const [isLoading, setIsLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);
    const [searchTerm, setSearchTerm] = useState('');

    useEffect(() => {
        fetchMappings();
    }, []);

    const fetchMappings = async () => {
        setIsLoading(true);
        try {
            const res = await fetch('/api/masters/mapping');
            if (!res.ok) throw new Error('Failed to fetch mappings');
            const data = await res.json();
            setMappings(data);
            setError(null);
        } catch (err) {
            setError('Could not load staff mapping data.');
            console.error(err);
        } finally {
            setIsLoading(false);
        }
    };

    const filtered = mappings.filter(m =>
        m.staff.StaffName.toLowerCase().includes(searchTerm.toLowerCase()) ||
        m.servicerequesttype.ServiceRequestTypeName.toLowerCase().includes(searchTerm.toLowerCase())
    );

    return (
        <MainLayout>
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                <div>
                    <h1 className="text-3xl font-black text-gray-900 tracking-tight">Staff Mapping</h1>
                    <p className="text-gray-500 font-medium">Assign responsible personnel to specific service request types.</p>
                </div>
                <div className="flex items-center gap-3">
                    <button
                        onClick={fetchMappings}
                        className="p-2.5 bg-white border border-gray-200 rounded-xl text-gray-400 hover:text-blue-600 transition-all active:scale-95"
                    >
                        <RefreshCw className={cn("w-5 h-5", isLoading && "animate-spin")} />
                    </button>
                    <button className="flex items-center gap-2 px-6 py-2.5 bg-indigo-600 rounded-xl text-sm font-bold text-white hover:bg-indigo-700 transition-all shadow-lg shadow-indigo-200 active:scale-95">
                        <Plus className="w-5 h-5" />
                        Create New Assignment
                    </button>
                </div>
            </div>

            <div className="bg-white rounded-3xl border border-gray-100 shadow-sm overflow-hidden mt-8">
                <div className="p-6 border-b border-gray-50 flex flex-col md:flex-row gap-4 items-center justify-between">
                    <div className="relative flex-1 w-full max-w-md">
                        <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                        <input
                            type="text"
                            placeholder="Search by staff name or request type..."
                            className="w-full bg-gray-50 border-none rounded-2xl py-2.5 pl-11 pr-4 text-sm focus:ring-2 focus:ring-blue-100 outline-none"
                            value={searchTerm}
                            onChange={(e) => setSearchTerm(e.target.value)}
                        />
                    </div>
                    <div className="bg-blue-50 px-4 py-2 rounded-xl border border-blue-100 flex items-center gap-2">
                        <AlertCircle className="w-4 h-4 text-blue-600" />
                        <p className="text-xs font-bold text-blue-900 leading-none">Automated escalation is active.</p>
                    </div>
                </div>

                {isLoading ? (
                    <div className="p-20 flex flex-col items-center justify-center gap-4">
                        <RefreshCw className="w-8 h-8 text-indigo-600 animate-spin" />
                        <p className="text-sm font-bold text-gray-400 uppercase tracking-widest">Querying Logic Table...</p>
                    </div>
                ) : filtered.length === 0 ? (
                    <div className="p-20 flex flex-col items-center justify-center gap-4 text-center">
                        <div className="w-20 h-20 bg-gray-50 rounded-full flex items-center justify-center">
                            <Database className="w-10 h-10 text-gray-200" />
                        </div>
                        <p className="text-sm font-bold text-gray-400 uppercase tracking-widest">No mappings found</p>
                    </div>
                ) : (
                    <div className="overflow-x-auto">
                        <table className="w-full text-left">
                            <thead>
                                <tr className="bg-gray-50/50 border-b border-gray-50">
                                    <th className="px-8 py-4 text-[10px] font-black text-gray-400 uppercase tracking-widest leading-none">Mapping ID</th>
                                    <th className="px-8 py-4 text-[10px] font-black text-gray-400 uppercase tracking-widest leading-none">Service Assignment</th>
                                    <th className="px-8 py-4 text-[10px] font-black text-gray-400 uppercase tracking-widest leading-none">Responsible Staff</th>
                                    <th className="px-8 py-4 text-[10px] font-black text-gray-400 uppercase tracking-widest leading-none">Validity</th>
                                    <th className="px-8 py-4 text-[10px] font-black text-gray-400 uppercase tracking-widest text-right px-12 leading-none">Actions</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-gray-50">
                                {filtered.map((m) => (
                                    <tr key={m.ServiceRequestTypeWisePersonID} className="group hover:bg-gray-50/50 transition-colors">
                                        <td className="px-8 py-5 text-sm font-black text-indigo-600">MAP-{m.ServiceRequestTypeWisePersonID}</td>
                                        <td className="px-8 py-5">
                                            <div className="flex items-center gap-2">
                                                <div className="w-8 h-8 bg-blue-100 rounded-lg flex items-center justify-center text-blue-600">
                                                    <ArrowRight className="w-4 h-4" />
                                                </div>
                                                <p className="text-sm font-bold text-gray-900 group-hover:text-blue-600 transition-colors">{m.servicerequesttype?.ServiceRequestTypeName}</p>
                                            </div>
                                        </td>
                                        <td className="px-8 py-5">
                                            <div className="flex items-center gap-3">
                                                <div className="w-10 h-10 rounded-xl bg-gray-100 flex items-center justify-center text-xs font-black text-gray-400">
                                                    {m.staff?.StaffName.substring(0, 2).toUpperCase()}
                                                </div>
                                                <div>
                                                    <p className="text-sm font-black text-gray-900">{m.staff?.StaffName}</p>
                                                    <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">Assigned Specialist</p>
                                                </div>
                                            </div>
                                        </td>
                                        <td className="px-8 py-5">
                                            <div className="flex items-center gap-2 text-xs font-bold text-gray-500">
                                                <Calendar className="w-3.5 h-3.5 text-gray-400" />
                                                <span>{new Date(m.FromDate).toLocaleDateString()}</span>
                                                <span className="text-gray-300">→</span>
                                                <span>{m.ToDate ? new Date(m.ToDate).toLocaleDateString() : 'Present'}</span>
                                            </div>
                                        </td>
                                        <td className="px-8 py-5 text-right px-12">
                                            <div className="flex items-center justify-end gap-2">
                                                <button className="p-2 hover:bg-white border border-transparent hover:border-gray-100 rounded-xl transition-all text-gray-400 hover:text-indigo-600">
                                                    <History className="w-4 h-4" />
                                                </button>
                                                <button className="p-2 hover:bg-white border border-transparent hover:border-gray-100 rounded-xl transition-all text-gray-400 hover:text-gray-900">
                                                    <MoreVertical className="w-4 h-4" />
                                                </button>
                                            </div>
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
