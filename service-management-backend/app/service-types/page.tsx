'use client';

import React, { useState, useEffect } from 'react';
import MainLayout from '@/components/layout/MainLayout';
import {
    Plus,
    Search,
    RefreshCw,
    ChevronRight,
    Tag,
    Layers,
    AlertCircle,
    Server,
    Users as UsersIcon
} from 'lucide-react';
import { cn } from '@/lib/utils';

interface ServiceType {
    ServiceTypeID: number;
    ServiceTypeName: string;
    Description: string | null;
    Sequence: number | null;
    IsForStaff: boolean | null;
    IsForStudent: boolean | null;
}

export default function ServiceTypesPage() {
    const [serviceTypes, setServiceTypes] = useState<ServiceType[]>([]);
    const [isLoading, setIsLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);
    const [searchTerm, setSearchTerm] = useState('');

    useEffect(() => {
        fetchServiceTypes();
    }, []);

    const fetchServiceTypes = async () => {
        setIsLoading(true);
        try {
            const res = await fetch('/api/masters/service-types');
            if (!res.ok) throw new Error('Failed to fetch service types');
            const data = await res.json();
            setServiceTypes(data);
            setError(null);
        } catch (err) {
            setError('Could not load service catalog.');
            console.error(err);
        } finally {
            setIsLoading(false);
        }
    };

    const filtered = serviceTypes.filter(t =>
        t.ServiceTypeName.toLowerCase().includes(searchTerm.toLowerCase())
    );

    return (
        <MainLayout>
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                <div>
                    <h1 className="text-3xl font-black text-gray-900 tracking-tight">Service Catalog</h1>
                    <p className="text-gray-500 font-medium">Define high-level service categories for the organization.</p>
                </div>
                <div className="flex items-center gap-3">
                    <button
                        onClick={fetchServiceTypes}
                        className="p-2.5 bg-white border border-gray-200 rounded-xl text-gray-400 hover:text-blue-600 transition-all active:scale-95"
                    >
                        <RefreshCw className={cn("w-5 h-5", isLoading && "animate-spin")} />
                    </button>
                    <button className="flex items-center gap-2 px-6 py-2.5 bg-blue-600 rounded-xl text-sm font-bold text-white hover:bg-blue-700 transition-all shadow-lg shadow-blue-200 active:scale-95">
                        <Plus className="w-5 h-5" />
                        New Service Type
                    </button>
                </div>
            </div>

            <div className="bg-white rounded-[2.5rem] border border-gray-100 shadow-sm overflow-hidden mt-8">
                <div className="p-8 border-b border-gray-50 flex items-center justify-between">
                    <div className="relative flex-1 max-w-md">
                        <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                        <input
                            type="text"
                            placeholder="Search catalog..."
                            className="w-full bg-gray-50 border-none rounded-2xl py-3 pl-11 pr-4 text-sm focus:ring-2 focus:ring-blue-100 outline-none"
                            value={searchTerm}
                            onChange={(e) => setSearchTerm(e.target.value)}
                        />
                    </div>
                </div>

                {isLoading ? (
                    <div className="p-20 flex flex-col items-center justify-center gap-4">
                        <RefreshCw className="w-8 h-8 text-blue-600 animate-spin" />
                        <p className="text-sm font-bold text-gray-400 uppercase tracking-widest">Loading Catalog...</p>
                    </div>
                ) : filtered.length === 0 ? (
                    <div className="p-20 flex flex-col items-center justify-center gap-4">
                        <Server className="w-12 h-12 text-gray-100" />
                        <p className="text-sm font-bold text-gray-400 uppercase tracking-widest">Catalog is empty</p>
                    </div>
                ) : (
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-0 divide-y md:divide-y-0 md:divide-x divide-gray-50">
                        {filtered.map((type) => (
                            <div key={type.ServiceTypeID} className="p-10 hover:bg-gray-50/50 transition-all group">
                                <div className="flex items-start justify-between mb-8">
                                    <div className="w-14 h-14 bg-blue-50 rounded-2xl flex items-center justify-center group-hover:bg-blue-600 group-hover:scale-110 transition-all duration-300 shadow-sm">
                                        <Layers className="w-7 h-7 text-blue-600 group-hover:text-white transition-colors" />
                                    </div>
                                    <div className="px-3 py-1 bg-white border border-gray-100 rounded-full text-[9px] font-black text-gray-400 uppercase tracking-widest shadow-sm">
                                        ID: {type.ServiceTypeID}
                                    </div>
                                </div>

                                <h3 className="text-xl font-black text-gray-900 mb-3 group-hover:text-blue-600 transition-colors uppercase tracking-tight">{type.ServiceTypeName}</h3>
                                <p className="text-xs text-gray-500 font-medium leading-relaxed mb-8 line-clamp-2">
                                    {type.Description || 'System defined service category for organizational workflows.'}
                                </p>

                                <div className="flex items-center gap-4 mb-8">
                                    <div className={cn(
                                        "px-3 py-1.5 rounded-xl border flex items-center gap-2",
                                        type.IsForStaff ? "bg-emerald-50 border-emerald-100 text-emerald-600" : "bg-gray-50 border-gray-100 text-gray-400"
                                    )}>
                                        <UsersIcon className="w-3.5 h-3.5" />
                                        <span className="text-[10px] font-black uppercase tracking-tight">Staff</span>
                                    </div>
                                    <div className={cn(
                                        "px-3 py-1.5 rounded-xl border flex items-center gap-2",
                                        type.IsForStudent ? "bg-blue-50 border-blue-100 text-blue-600" : "bg-gray-50 border-gray-100 text-gray-400"
                                    )}>
                                        <Tag className="w-3.5 h-3.5" />
                                        <span className="text-[10px] font-black uppercase tracking-tight">Student</span>
                                    </div>
                                </div>

                                <div className="mt-auto pt-8 border-t border-gray-50 flex items-center justify-between">
                                    <div className="flex items-center gap-2 text-[10px] font-black text-gray-400 uppercase tracking-widest">
                                        <div className="w-1.5 h-1.5 rounded-full bg-blue-600 animate-pulse" />
                                        Priority: {type.Sequence || '0'}
                                    </div>
                                    <button className="flex items-center gap-2 text-xs font-black text-blue-600 hover:gap-3 transition-all">
                                        EDIT
                                        <ChevronRight className="w-4 h-4" />
                                    </button>
                                </div>
                            </div>
                        ))}
                    </div>
                )}
            </div>
        </MainLayout>
    );
}
