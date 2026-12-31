'use client';

import React, { useState, useEffect } from 'react';
import MainLayout from '@/components/layout/MainLayout';
import {
    Search,
    Filter,
    Plus,
    MoreHorizontal,
    ChevronLeft,
    ChevronRight,
    Download,
    Calendar,
    RefreshCw,
    AlertCircle
} from 'lucide-react';
import { cn } from '@/lib/utils';
import StatusBadge from '@/components/ui/StatusBadge';
import Link from 'next/link';
import CreateRequestModal from '@/components/modals/CreateRequestModal';

interface ServiceRequest {
    ServiceRequestID: number;
    ServiceRequestNo: string;
    ServiceRequestTitle: string;
    ServiceRequestDateTime: string;
    PriorityLevel: string;
    servicerequesttype: {
        ServiceRequestTypeName: string;
        servicedept: {
            ServiceDeptName: string;
        }
    };
    servicerequeststatus: {
        ServiceRequestStatusName: string;
        ServiceRequestStatusSystemName: string;
    };
    sec_user: {
        UserName: string;
    };
}

export default function RequestListPage() {
    const [requests, setRequests] = useState<ServiceRequest[]>([]);
    const [isLoading, setIsLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);
    const [searchTerm, setSearchTerm] = useState('');
    const [statusFilter, setStatusFilter] = useState('All Status');
    const [isModalOpen, setIsModalOpen] = useState(false);

    useEffect(() => {
        fetchRequests();
    }, []);

    const fetchRequests = async () => {
        setIsLoading(true);
        try {
            const res = await fetch('/api/requests');
            if (!res.ok) throw new Error('Failed to fetch requests');
            const data = await res.json();
            setRequests(data);
            setError(null);
        } catch (err) {
            setError('Could not load service requests.');
            console.error(err);
        } finally {
            setIsLoading(false);
        }
    };

    const filteredRequests = requests.filter(req => {
        const matchesSearch =
            req.ServiceRequestNo.toLowerCase().includes(searchTerm.toLowerCase()) ||
            req.ServiceRequestTitle.toLowerCase().includes(searchTerm.toLowerCase()) ||
            req.sec_user.UserName.toLowerCase().includes(searchTerm.toLowerCase());

        const matchesStatus = statusFilter === 'All Status' ||
            req.servicerequeststatus.ServiceRequestStatusName === statusFilter;

        return matchesSearch && matchesStatus;
    });

    return (
        <MainLayout>
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                <div>
                    <h1 className="text-3xl font-black text-gray-900 tracking-tight">Service Requests</h1>
                    <p className="text-gray-500 font-medium">Manage and track all service tickets across the organization.</p>
                </div>
                <div className="flex items-center gap-3">
                    <button
                        onClick={fetchRequests}
                        className="p-2.5 bg-white border border-gray-200 rounded-xl text-gray-400 hover:text-blue-600 transition-all active:scale-95"
                    >
                        <RefreshCw className={cn("w-5 h-5", isLoading && "animate-spin")} />
                    </button>
                    <button className="flex items-center gap-2 px-4 py-2 bg-white border border-gray-200 rounded-xl text-sm font-bold text-gray-600 hover:bg-gray-50 transition-all">
                        <Download className="w-4 h-4" />
                        Export
                    </button>
                    <button
                        onClick={() => setIsModalOpen(true)}
                        className="flex items-center gap-2 px-6 py-2.5 bg-blue-600 rounded-xl text-sm font-bold text-white hover:bg-blue-700 transition-all shadow-lg shadow-blue-200"
                    >
                        <Plus className="w-5 h-5" />
                        Create Request
                    </button>
                </div>
            </div>

            <div className="bg-white rounded-[2.5rem] border border-gray-100 shadow-sm overflow-hidden mt-8">
                {/* Filters Header */}
                <div className="p-6 border-b border-gray-50 flex flex-col md:flex-row gap-4">
                    <div className="relative flex-1">
                        <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                        <input
                            type="text"
                            placeholder="Search by ID, title, or requestor..."
                            className="w-full bg-gray-50 border-none rounded-2xl py-3 pl-11 pr-4 text-sm focus:ring-2 focus:ring-blue-100 transition-all outline-none"
                            value={searchTerm}
                            onChange={(e) => setSearchTerm(e.target.value)}
                        />
                    </div>
                    <div className="flex items-center gap-3">
                        <select
                            className="bg-gray-50 border-none rounded-xl py-3 px-6 text-sm font-black text-gray-600 focus:ring-2 focus:ring-blue-100 transition-all outline-none cursor-pointer"
                            value={statusFilter}
                            onChange={(e) => setStatusFilter(e.target.value)}
                        >
                            <option>All Status</option>
                            <option>Open</option>
                            <option>In Progress</option>
                            <option>Resolved</option>
                            <option>Closed</option>
                        </select>
                        <button className="p-3 bg-gray-900 rounded-xl hover:bg-black transition-colors shadow-lg active:scale-95">
                            <Filter className="w-5 h-5 text-white" />
                        </button>
                    </div>
                </div>

                {isLoading ? (
                    <div className="p-20 flex flex-col items-center justify-center gap-4">
                        <RefreshCw className="w-10 h-10 text-blue-600 animate-spin" />
                        <p className="text-[10px] font-black text-gray-400 uppercase tracking-[0.2em] animate-pulse">Scanning Neural Network...</p>
                    </div>
                ) : error ? (
                    <div className="p-20 flex flex-col items-center justify-center gap-4">
                        <AlertCircle className="w-12 h-12 text-rose-500" />
                        <p className="text-sm font-black text-gray-900">{error}</p>
                        <button onClick={fetchRequests} className="text-blue-600 text-xs font-black uppercase tracking-widest hover:underline">Retry Connection</button>
                    </div>
                ) : filteredRequests.length === 0 ? (
                    <div className="p-20 flex flex-col items-center justify-center gap-6 text-center">
                        <div className="w-24 h-24 bg-gray-50 rounded-full flex items-center justify-center">
                            <Plus className="w-12 h-12 text-gray-200" />
                        </div>
                        <div>
                            <p className="text-sm font-black text-gray-400 uppercase tracking-widest">No signals detected</p>
                            <p className="text-xs text-gray-400 mt-2 font-medium">Try clearing your filters or create a new request.</p>
                        </div>
                    </div>
                ) : (
                    <div className="overflow-x-auto">
                        <table className="w-full text-left">
                            <thead>
                                <tr className="bg-gray-50/50">
                                    <th className="px-8 py-5 text-[10px] font-black text-gray-400 uppercase tracking-widest">Signal ID</th>
                                    <th className="px-8 py-5 text-[10px] font-black text-gray-400 uppercase tracking-widest">Request Matrix</th>
                                    <th className="px-8 py-5 text-[10px] font-black text-gray-400 uppercase tracking-widest">Routing</th>
                                    <th className="px-8 py-5 text-[10px] font-black text-gray-400 uppercase tracking-widest">Status Handle</th>
                                    <th className="px-8 py-5 text-[10px] font-black text-gray-400 uppercase tracking-widest">Timeline</th>
                                    <th className="px-8 py-5 text-[10px] font-black text-gray-400 uppercase tracking-widest text-right px-12">Action</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-gray-50">
                                {filteredRequests.map((req) => (
                                    <tr key={req.ServiceRequestID} className="group hover:bg-gray-50/30 transition-colors">
                                        <td className="px-8 py-6">
                                            <span className="text-[10px] font-black text-blue-600 bg-blue-50 px-2 py-1 rounded tracking-widest">
                                                {req.ServiceRequestNo}
                                            </span>
                                        </td>
                                        <td className="px-8 py-6 max-w-md">
                                            <Link href={`/requests/${req.ServiceRequestID}`} className="block group/link">
                                                <p className="text-sm font-black text-gray-900 group-hover/link:text-blue-600 transition-colors line-clamp-1">{req.ServiceRequestTitle}</p>
                                                <div className="flex items-center gap-2 mt-1">
                                                    <span className={cn(
                                                        "text-[9px] font-black px-1.5 py-0.5 rounded tracking-tighter uppercase",
                                                        req.PriorityLevel === 'High' ? "bg-rose-50 text-rose-600" : "bg-gray-100 text-gray-500"
                                                    )}>
                                                        {req.PriorityLevel}
                                                    </span>
                                                    <span className="text-[9px] font-bold text-gray-300">•</span>
                                                    <span className="text-[9px] font-black text-gray-400 uppercase tracking-widest">{req.servicerequesttype?.ServiceRequestTypeName}</span>
                                                </div>
                                            </Link>
                                        </td>
                                        <td className="px-8 py-6">
                                            <div className="flex items-center gap-3">
                                                <div className="w-8 h-8 rounded-xl bg-gray-100 flex items-center justify-center">
                                                    <span className="text-[10px] font-black text-gray-400">{req.servicerequesttype?.servicedept?.ServiceDeptName.substring(0, 2).toUpperCase()}</span>
                                                </div>
                                                <span className="text-xs font-black text-gray-600">{req.servicerequesttype?.servicedept?.ServiceDeptName}</span>
                                            </div>
                                        </td>
                                        <td className="px-8 py-6">
                                            <StatusBadge status={req.servicerequeststatus.ServiceRequestStatusName} />
                                        </td>
                                        <td className="px-8 py-6">
                                            <div className="flex items-center gap-2 text-gray-400">
                                                <Calendar className="w-3.5 h-3.5" />
                                                <span className="text-[10px] font-black uppercase tracking-widest">{new Date(req.ServiceRequestDateTime).toLocaleDateString()}</span>
                                            </div>
                                        </td>
                                        <td className="px-8 py-6 text-right px-12">
                                            <div className="flex items-center justify-end gap-2">
                                                <Link
                                                    href={`/requests/${req.ServiceRequestID}`}
                                                    className="p-2 hover:bg-white border border-transparent hover:border-gray-100 rounded-xl transition-all text-gray-400 hover:text-blue-600 active:scale-95"
                                                >
                                                    <ChevronRight className="w-5 h-5" />
                                                </Link>
                                                <button className="p-2 hover:bg-white border border-transparent hover:border-gray-100 rounded-xl transition-all text-gray-400 hover:text-gray-900 active:scale-95">
                                                    <MoreHorizontal className="w-5 h-5" />
                                                </button>
                                            </div>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                )}

                {/* Pagination (Simplified for now) */}
                <div className="p-8 border-t border-gray-50 flex items-center justify-between">
                    <p className="text-[10px] font-black text-gray-400 uppercase tracking-widest">
                        Total Signals: <span className="text-gray-900">{filteredRequests.length}</span>
                    </p>
                    <div className="flex items-center gap-2">
                        <button className="p-2 border border-gray-100 rounded-xl text-gray-400 transition-all opacity-50 cursor-not-allowed">
                            <ChevronLeft className="w-5 h-5" />
                        </button>
                        <button className="px-4 py-2 bg-blue-600 text-white rounded-xl text-xs font-black shadow-lg shadow-blue-100">1</button>
                        <button className="p-2 border border-gray-100 rounded-xl text-gray-400 hover:bg-gray-50 transition-all active:scale-95">
                            <ChevronRight className="w-5 h-5" />
                        </button>
                    </div>
                </div>
            </div>
            <CreateRequestModal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} />
        </MainLayout>
    );
}
