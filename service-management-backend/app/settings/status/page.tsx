'use client';

import React, { useState, useEffect } from 'react';
import MainLayout from '@/components/layout/MainLayout';
import {
    RefreshCw,
    Plus,
    Search,
    ShieldCheck,
    AlertCircle,
    MoreVertical,
    Lock,
    Unlock,
    Edit3
} from 'lucide-react';
import { cn } from '@/lib/utils';
import StatusModal from '@/components/modals/StatusModal';

interface Status {
    ServiceRequestStatusID: number;
    ServiceRequestStatusName: string;
    ServiceRequestStatusSystemName: string;
    Sequence: number | null;
    Description: string | null;
    IsOpen: boolean | null;
    IsNoFurtherActionRequired: boolean | null;
    IsAllowedForTechnician: boolean | null;
}

export default function StatusMasterPage() {
    const [statuses, setStatuses] = useState<Status[]>([]);
    const [isLoading, setIsLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);
    const [searchTerm, setSearchTerm] = useState('');

    // Modal states
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [selectedStatus, setSelectedStatus] = useState<Status | null>(null);

    useEffect(() => {
        fetchStatuses();
    }, []);

    const fetchStatuses = async () => {
        setIsLoading(true);
        try {
            const res = await fetch('/api/masters/statuses');
            if (!res.ok) throw new Error('Failed to fetch statuses');
            const data = await res.json();
            setStatuses(data);
            setError(null);
        } catch (err) {
            setError('Could not load statuses.');
            console.error(err);
        } finally {
            setIsLoading(false);
        }
    };

    const handleEdit = (status: Status) => {
        setSelectedStatus(status);
        setIsModalOpen(true);
    };

    const handleAddNew = () => {
        setSelectedStatus(null);
        setIsModalOpen(true);
    };

    const filtered = statuses.filter(s =>
        s.ServiceRequestStatusName.toLowerCase().includes(searchTerm.toLowerCase()) ||
        s.ServiceRequestStatusSystemName.toLowerCase().includes(searchTerm.toLowerCase())
    );

    return (
        <MainLayout>
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                <div>
                    <h1 className="text-3xl font-black text-gray-900 tracking-tight">Status Master</h1>
                    <p className="text-gray-500 font-medium tracking-tight">Define and manage the lifecycle stages of service requests.</p>
                </div>
                <div className="flex items-center gap-3">
                    <button
                        onClick={fetchStatuses}
                        className="p-3 bg-white border border-gray-100 rounded-2xl text-gray-400 hover:text-indigo-600 transition-all active:scale-95"
                    >
                        <RefreshCw className={cn("w-5 h-5", isLoading && "animate-spin")} />
                    </button>
                    <button
                        onClick={handleAddNew}
                        className="flex items-center gap-2 px-8 py-3 bg-indigo-600 rounded-2xl text-sm font-black text-white hover:bg-indigo-700 transition-all shadow-xl shadow-indigo-500/10 active:scale-95"
                    >
                        <Plus className="w-5 h-5" />
                        Init New State
                    </button>
                </div>
            </div>

            <div className="bg-white rounded-[2.5rem] border border-gray-100 shadow-sm overflow-hidden mt-12 mb-8">
                <div className="p-8 border-b border-gray-50 flex items-center justify-between bg-white relative z-10">
                    <div className="relative max-w-md w-full">
                        <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                        <input
                            type="text"
                            placeholder="Identify status by display name or system code..."
                            className="w-full bg-gray-50 border-none rounded-2xl py-3.5 pl-11 pr-4 text-sm font-bold focus:ring-2 focus:ring-indigo-100 outline-none"
                            value={searchTerm}
                            onChange={(e) => setSearchTerm(e.target.value)}
                        />
                    </div>
                </div>

                {isLoading ? (
                    <div className="p-20 flex flex-col items-center justify-center gap-4">
                        <RefreshCw className="w-10 h-10 text-indigo-600 animate-spin" />
                        <p className="text-[10px] font-black text-gray-400 uppercase tracking-widest animate-pulse">Parsing Lifecycles...</p>
                    </div>
                ) : filtered.length === 0 ? (
                    <div className="p-20 flex flex-col items-center justify-center gap-6 text-center">
                        <div className="w-24 h-24 bg-gray-50 rounded-full flex items-center justify-center">
                            <ShieldCheck className="w-12 h-12 text-gray-200" />
                        </div>
                        <div>
                            <p className="text-sm font-black text-gray-400 uppercase tracking-widest">No matching statuses</p>
                            <p className="text-xs text-gray-400 mt-2 font-medium">Try broadening your search or initialize a new state.</p>
                        </div>
                    </div>
                ) : (
                    <div className="overflow-x-auto">
                        <table className="w-full text-left">
                            <thead>
                                <tr className="bg-gray-50/50">
                                    <th className="px-8 py-5 text-[9px] font-black text-gray-400 uppercase tracking-widest text-center">Order</th>
                                    <th className="px-8 py-5 text-[9px] font-black text-gray-400 uppercase tracking-widest">Status Matrix</th>
                                    <th className="px-8 py-5 text-[9px] font-black text-gray-400 uppercase tracking-widest text-center">Lifecycle</th>
                                    <th className="px-8 py-5 text-[9px] font-black text-gray-400 uppercase tracking-widest text-center">Security</th>
                                    <th className="px-8 py-5 text-[9px] font-black text-gray-400 uppercase tracking-widest text-right px-12">Action</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-gray-50">
                                {filtered.map((status) => (
                                    <tr key={status.ServiceRequestStatusID} className="group hover:bg-gray-50/30 transition-all">
                                        <td className="px-8 py-6 text-center text-sm font-black text-gray-400 group-hover:text-indigo-600 transition-colors">
                                            {status.Sequence?.toString().padStart(2, '0') || '00'}
                                        </td>
                                        <td className="px-8 py-6">
                                            <div className="flex items-center gap-4">
                                                <div className={cn(
                                                    "w-10 h-10 rounded-2xl flex items-center justify-center transition-all",
                                                    status.IsOpen ? "bg-emerald-50 text-emerald-600" : "bg-gray-100 text-gray-400"
                                                )}>
                                                    {status.IsOpen ? <Unlock className="w-5 h-5" /> : <Lock className="w-5 h-5" />}
                                                </div>
                                                <div>
                                                    <p className="text-sm font-black text-gray-900 group-hover:text-indigo-600 transition-colors uppercase tracking-tight">{status.ServiceRequestStatusName}</p>
                                                    <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest opacity-60">{status.ServiceRequestStatusSystemName}</p>
                                                </div>
                                            </div>
                                        </td>
                                        <td className="px-8 py-6 text-center">
                                            {status.IsNoFurtherActionRequired ? (
                                                <span className="text-[9px] font-black px-2.5 py-1 bg-gray-100 text-gray-500 rounded-lg tracking-widest border border-gray-200">FINALIZED</span>
                                            ) : (
                                                <span className="text-[9px] font-black px-2.5 py-1 bg-emerald-50 text-emerald-600 rounded-lg tracking-widest border border-emerald-100">ACTIVE FLOW</span>
                                            )}
                                        </td>
                                        <td className="px-8 py-6 text-center">
                                            <div className="flex items-center justify-center gap-1.5">
                                                <div className={cn(
                                                    "w-2 h-2 rounded-full",
                                                    status.IsAllowedForTechnician ? "bg-indigo-500 shadow-lg shadow-indigo-500/40" : "bg-rose-500 opacity-20"
                                                )} />
                                                <span className="text-[10px] font-black text-gray-600 uppercase tracking-tighter">
                                                    {status.IsAllowedForTechnician ? 'TECH_ACCESS' : 'ADMIN_ONLY'}
                                                </span>
                                            </div>
                                        </td>
                                        <td className="px-8 py-6 text-right px-12">
                                            <div className="flex items-center justify-end gap-3">
                                                <button
                                                    onClick={() => handleEdit(status)}
                                                    className="flex items-center gap-2 px-5 py-2.5 bg-gray-900 text-white rounded-xl text-[10px] font-black uppercase tracking-widest hover:bg-black transition-all active:scale-95 shadow-lg shadow-black/5"
                                                >
                                                    <Edit3 className="w-3.5 h-3.5" />
                                                    Config
                                                </button>
                                                <button className="p-2.5 hover:bg-white border border-transparent hover:border-gray-100 rounded-xl transition-all text-gray-400 hover:text-gray-900 shadow-sm">
                                                    <MoreVertical className="w-5 h-5" />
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

            <StatusModal
                isOpen={isModalOpen}
                onClose={() => setIsModalOpen(false)}
                onSuccess={fetchStatuses}
                status={selectedStatus}
            />
        </MainLayout>
    );
}
