'use client';

import React, { useState, useEffect } from 'react';
import MainLayout from '@/components/layout/MainLayout';
import {
  Tag,
  Plus,
  Search,
  RefreshCw,
  MoreVertical,
  Users,
  GraduationCap,
  Edit3,
  AlertCircle,
  Hash
} from 'lucide-react';
import { cn } from '@/lib/utils';
import ServiceTypeModal from '@/components/modals/ServiceTypeModal';

interface ServiceType {
  ServiceTypeID: number;
  ServiceTypeName: string;
  Description: string | null;
  Sequence: number | null;
  IsForStaff: string | boolean;
  IsForStudent: string | boolean;
  Created: string;
}

export default function ServiceTypeMasterPage() {
  const [serviceTypes, setServiceTypes] = useState<ServiceType[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [searchTerm, setSearchTerm] = useState('');

  // Modal states
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedType, setSelectedType] = useState<ServiceType | null>(null);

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
      setError('Could not Load Protocol Classifications.');
      console.error(err);
    } finally {
      setIsLoading(false);
    }
  };

  const handleEdit = (type: ServiceType) => {
    setSelectedType(type);
    setIsModalOpen(true);
  };

  const handleAddNew = () => {
    setSelectedType(null);
    setIsModalOpen(true);
  };

  const filtered = serviceTypes.filter(s =>
    s.ServiceTypeName.toLowerCase().includes(searchTerm.toLowerCase()) ||
    (s.Description && s.Description.toLowerCase().includes(searchTerm.toLowerCase()))
  );

  return (
    <MainLayout>
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-black text-gray-900 tracking-tight italic uppercase">Service Categories</h1>
          <p className="text-gray-500 font-medium tracking-tight uppercase text-[10px] mt-1 tracking-[0.2em]">High-level classification of operational service protocols.</p>
        </div>
        <div className="flex items-center gap-3">
          <button
            onClick={fetchServiceTypes}
            className="p-3 bg-white border border-gray-100 rounded-2xl text-gray-400 hover:text-emerald-600 transition-all active:scale-95"
          >
            <RefreshCw className={cn("w-5 h-5", isLoading && "animate-spin")} />
          </button>
          <button
            onClick={handleAddNew}
            className="flex items-center gap-2 px-8 py-3 bg-emerald-600 rounded-2xl text-sm font-black text-white hover:bg-emerald-700 transition-all shadow-xl shadow-emerald-500/10 active:scale-95"
          >
            <Plus className="w-5 h-5" />
            Initialize Category
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-12">
        <div className="bg-white p-8 rounded-[2rem] border border-gray-100 shadow-sm flex items-center gap-6 group hover:border-emerald-100 transition-all cursor-default">
          <div className="w-14 h-14 bg-emerald-50 rounded-[1.25rem] flex items-center justify-center transition-all group-hover:bg-emerald-600">
            <Tag className="w-7 h-7 text-emerald-600 transition-colors group-hover:text-white" />
          </div>
          <div>
            <p className="text-[10px] font-black text-gray-400 uppercase tracking-[0.2em] leading-none mb-2">Total Categories</p>
            <p className="text-3xl font-black text-gray-900 leading-none">{serviceTypes.length}</p>
          </div>
        </div>
      </div>

      <div className="bg-white rounded-[2.5rem] border border-gray-100 shadow-sm overflow-hidden mt-12 mb-8">
        <div className="p-8 border-b border-gray-50 flex flex-col md:flex-row gap-6 items-center justify-between bg-white relative z-10">
          <div className="relative flex-1 w-full">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
            <input
              type="text"
              placeholder="Track category by name, scope or priority..."
              className="w-full bg-gray-50 border-none rounded-2xl py-3.5 pl-11 pr-4 text-sm font-bold focus:ring-2 focus:ring-emerald-100 outline-none"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>
        </div>

        {isLoading ? (
          <div className="p-20 flex flex-col items-center justify-center gap-4 text-center">
            <RefreshCw className="w-10 h-10 text-emerald-600 animate-spin" />
            <p className="text-[10px] font-black text-gray-400 uppercase tracking-widest animate-pulse">Synchronizing Classifications...</p>
          </div>
        ) : error ? (
          <div className="p-20 flex flex-col items-center justify-center gap-4 text-center">
            <AlertCircle className="w-12 h-12 text-rose-500" />
            <div>
              <p className="text-sm font-black text-gray-900 uppercase">Classification Access Error</p>
              <p className="text-xs text-gray-400 font-bold mt-1">Unable to synchronize with Service Type Master.</p>
            </div>
            <button onClick={fetchServiceTypes} className="mt-4 px-6 py-2 bg-emerald-50 text-emerald-600 rounded-xl text-[10px] font-black uppercase tracking-widest hover:bg-emerald-100 transition-all">Retry Link</button>
          </div>
        ) : filtered.length === 0 ? (
          <div className="p-20 flex flex-col items-center justify-center gap-6 text-center">
            <div className="w-24 h-24 bg-gray-50 rounded-full flex items-center justify-center">
              <Tag className="w-12 h-12 text-gray-200" />
            </div>
            <div>
              <p className="text-sm font-black text-gray-400 uppercase tracking-widest">No active categories</p>
              <p className="text-xs text-gray-400 mt-2 font-medium">Try broadening your search or define a new service geometry.</p>
            </div>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left">
              <thead>
                <tr className="bg-gray-50/50">
                  <th className="px-8 py-5 text-[9px] font-black text-gray-400 uppercase tracking-widest text-center">Seq</th>
                  <th className="px-8 py-5 text-[9px] font-black text-gray-400 uppercase tracking-widest">Protocol Category</th>
                  <th className="px-8 py-5 text-[9px] font-black text-gray-400 uppercase tracking-widest">Entity Target</th>
                  <th className="px-8 py-5 text-[9px] font-black text-gray-400 uppercase tracking-widest text-right px-12">Action</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-50">
                {filtered.map((type) => (
                  <tr key={type.ServiceTypeID} className="group hover:bg-gray-50/30 transition-all">
                    <td className="px-8 py-6 text-center">
                      <div className="flex items-center justify-center gap-1 text-[10px] font-black text-emerald-600 bg-emerald-50 px-2.5 py-1 rounded-xl">
                        <Hash className="w-3 h-3" />
                        <span>{type.Sequence ?? '--'}</span>
                      </div>
                    </td>
                    <td className="px-8 py-6 max-w-sm">
                      <p className="text-sm font-black text-gray-900 group-hover:text-emerald-600 transition-colors uppercase tracking-tight">{type.ServiceTypeName}</p>
                      <p className="text-[10px] text-gray-400 mt-1 font-bold italic line-clamp-1">{type.Description || 'Standardized service protocol category'}</p>
                    </td>
                    <td className="px-8 py-6">
                      <div className="flex items-center gap-3">
                        <div className={cn(
                          "flex items-center gap-1.5 px-3 py-1 rounded-lg text-[9px] font-black uppercase tracking-widest",
                          (type.IsForStaff === "Yes" || type.IsForStaff === true) ? "bg-emerald-50 text-emerald-600" : "bg-gray-100 text-gray-300"
                        )}>
                          <Users className="w-3 h-3" />
                          Staff
                        </div>
                        <div className={cn(
                          "flex items-center gap-1.5 px-3 py-1 rounded-lg text-[9px] font-black uppercase tracking-widest",
                          (type.IsForStudent === "Yes" || type.IsForStudent === true) ? "bg-blue-50 text-blue-600" : "bg-gray-100 text-gray-300"
                        )}>
                          <GraduationCap className="w-3 h-3" />
                          Student
                        </div>
                      </div>
                    </td>
                    <td className="px-8 py-6 text-right px-12">
                      <div className="flex items-center justify-end gap-3">
                        <button
                          onClick={() => handleEdit(type)}
                          className="flex items-center gap-2 px-5 py-2.5 bg-gray-900 text-white rounded-xl text-[10px] font-black uppercase tracking-widest hover:bg-black transition-all active:scale-95 shadow-lg shadow-black/5"
                        >
                          <Edit3 className="w-3.5 h-3.5" />
                          Configure
                        </button>
                        <button className="p-2.5 hover:bg-white border border-transparent hover:border-gray-100 rounded-xl transition-all text-gray-400 hover:text-gray-900 shadow-sm group-hover:shadow-md">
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

      <ServiceTypeModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        onSuccess={fetchServiceTypes}
        serviceType={selectedType}
      />
    </MainLayout>
  );
}
