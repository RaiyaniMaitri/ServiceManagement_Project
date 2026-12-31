'use client';

import React, { useState, useEffect } from 'react';
import MainLayout from '@/components/layout/MainLayout';
import {
  Link2,
  Plus,
  Search,
  RefreshCw,
  MoreVertical,
  Calendar,
  ChevronRight,
  UserCheck,
  Layers,
  Edit3,
  AlertCircle,
  Activity
} from 'lucide-react';
import { cn } from '@/lib/utils';
import MappingModal from '@/components/modals/MappingModal';

interface Mapping {
  ServiceRequestTypeWisePersonID: number;
  ServiceRequestTypeID: number;
  StaffID: number;
  FromDate: string;
  ToDate: string | null;
  Description: string | null;
  servicerequesttype: {
    ServiceRequestTypeName: string;
  } | null;
  staff: {
    StaffName: string;
  } | null;
  Created: string;
}

export default function MappingMasterPage() {
  const [mappings, setMappings] = useState<Mapping[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [searchTerm, setSearchTerm] = useState('');

  // Modal states
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedMapping, setSelectedMapping] = useState<Mapping | null>(null);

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
      setError('Could not access mapping matrix.');
      console.error(err);
    } finally {
      setIsLoading(false);
    }
  };

  const handleEdit = (mapping: Mapping) => {
    setSelectedMapping(mapping);
    setIsModalOpen(true);
  };

  const handleAddNew = () => {
    setSelectedMapping(null);
    setIsModalOpen(true);
  };

  const filtered = mappings.filter(m =>
    (m.staff?.StaffName.toLowerCase().includes(searchTerm.toLowerCase())) ||
    (m.servicerequesttype?.ServiceRequestTypeName.toLowerCase().includes(searchTerm.toLowerCase()))
  );

  return (
    <MainLayout>
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-black text-gray-900 tracking-tight">Assignment Matrix</h1>
          <p className="text-gray-500 font-medium tracking-tight">Bridge service request protocols with specialized technical leads.</p>
        </div>
        <div className="flex items-center gap-3">
          <button
            onClick={fetchMappings}
            className="p-3 bg-white border border-gray-100 rounded-2xl text-gray-400 hover:text-orange-600 transition-all active:scale-95"
          >
            <RefreshCw className={cn("w-5 h-5", isLoading && "animate-spin")} />
          </button>
          <button
            onClick={handleAddNew}
            className="flex items-center gap-2 px-8 py-3 bg-orange-600 rounded-2xl text-sm font-black text-white hover:bg-orange-700 transition-all shadow-xl shadow-orange-500/10 active:scale-95"
          >
            <Plus className="w-5 h-5" />
            Forge Logic Link
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-12">
        <div className="bg-white p-8 rounded-[2rem] border border-gray-100 shadow-sm flex items-center gap-6 group hover:border-orange-100 transition-all cursor-default">
          <div className="w-14 h-14 bg-orange-50 rounded-[1.25rem] flex items-center justify-center transition-all group-hover:bg-orange-600">
            <Link2 className="w-7 h-7 text-orange-600 transition-colors group-hover:text-white" />
          </div>
          <div>
            <p className="text-[10px] font-black text-gray-400 uppercase tracking-[0.2em] leading-none mb-2">Active Linkages</p>
            <p className="text-3xl font-black text-gray-900 leading-none">{mappings.length}</p>
          </div>
        </div>
      </div>

      <div className="bg-white rounded-[2.5rem] border border-gray-100 shadow-sm overflow-hidden mt-12 mb-8">
        <div className="p-8 border-b border-gray-50 flex flex-col md:flex-row gap-6 items-center justify-between bg-white relative z-10">
          <div className="relative flex-1 w-full">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
            <input
              type="text"
              placeholder="Search by personnel signature or logic node..."
              className="w-full bg-gray-50 border-none rounded-2xl py-3.5 pl-11 pr-4 text-sm font-bold focus:ring-2 focus:ring-orange-100 outline-none"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>
        </div>

        {isLoading ? (
          <div className="p-20 flex flex-col items-center justify-center gap-4 text-center">
            <RefreshCw className="w-10 h-10 text-orange-600 animate-spin" />
            <p className="text-[10px] font-black text-gray-400 uppercase tracking-widest animate-pulse">Scanning Neural Links...</p>
          </div>
        ) : error ? (
          <div className="p-20 flex flex-col items-center justify-center gap-4 text-center">
            <AlertCircle className="w-12 h-12 text-rose-500" />
            <div>
              <p className="text-sm font-black text-gray-900 uppercase">Matrix Synchronization Error</p>
              <p className="text-xs text-gray-400 font-bold mt-1">Unable to access the Mapping Registry.</p>
            </div>
            <button onClick={fetchMappings} className="mt-4 px-6 py-2 bg-orange-50 text-orange-600 rounded-xl text-[10px] font-black uppercase tracking-widest hover:bg-orange-100 transition-all">Retry Link</button>
          </div>
        ) : filtered.length === 0 ? (
          <div className="p-20 flex flex-col items-center justify-center gap-6 text-center">
            <div className="w-24 h-24 bg-gray-50 rounded-full flex items-center justify-center">
              <Link2 className="w-12 h-12 text-gray-200" />
            </div>
            <div>
              <p className="text-sm font-black text-gray-400 uppercase tracking-widest">No connections detected</p>
              <p className="text-xs text-gray-400 mt-2 font-medium">Try broadening your search or forge a new assignment logic.</p>
            </div>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left">
              <thead>
                <tr className="bg-gray-50/50">
                  <th className="px-8 py-5 text-[9px] font-black text-gray-400 uppercase tracking-widest">Logic Node</th>
                  <th className="px-8 py-5 text-[9px] font-black text-gray-400 uppercase tracking-widest">Assigned Operative</th>
                  <th className="px-8 py-5 text-[9px] font-black text-gray-400 uppercase tracking-widest">Validation Span</th>
                  <th className="px-8 py-5 text-[9px] font-black text-gray-400 uppercase tracking-widest text-center">Status</th>
                  <th className="px-8 py-5 text-[9px] font-black text-gray-400 uppercase tracking-widest text-right px-12">Action</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-50">
                {filtered.map((mapping) => (
                  <tr key={mapping.ServiceRequestTypeWisePersonID} className="group hover:bg-gray-50/30 transition-all">
                    <td className="px-8 py-6">
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 bg-emerald-50 rounded-xl flex items-center justify-center">
                          <Layers className="w-5 h-5 text-emerald-600" />
                        </div>
                        <div>
                          <p className="text-sm font-black text-gray-900 group-hover:text-orange-600 transition-colors uppercase tracking-tight">{mapping.servicerequesttype?.ServiceRequestTypeName}</p>
                          <p className="text-[10px] text-gray-400 font-bold tracking-widest lowercase">Type ID: #{mapping.ServiceRequestTypeID}</p>
                        </div>
                      </div>
                    </td>
                    <td className="px-8 py-6">
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 bg-blue-50 rounded-xl flex items-center justify-center">
                          <UserCheck className="w-5 h-5 text-blue-600" />
                        </div>
                        <div>
                          <p className="text-sm font-black text-gray-900 group-hover:text-orange-600 transition-colors uppercase tracking-tight">{mapping.staff?.StaffName}</p>
                          <p className="text-[10px] text-gray-400 font-bold tracking-widest lowercase">Operative ID: #{mapping.StaffID}</p>
                        </div>
                      </div>
                    </td>
                    <td className="px-8 py-6">
                      <div className="flex flex-col gap-1.5">
                        <div className="flex items-center gap-2 text-gray-600">
                          <Calendar className="w-3 h-3 text-orange-400" />
                          <span className="text-[10px] font-black uppercase tracking-tight">S: {new Date(mapping.FromDate).toLocaleDateString()}</span>
                        </div>
                        <div className="flex items-center gap-2 text-gray-400 text-[9px] font-bold uppercase tracking-widest">
                          <span>E: {mapping.ToDate ? new Date(mapping.ToDate).toLocaleDateString() : 'INDETERMINATE'}</span>
                        </div>
                      </div>
                    </td>
                    <td className="px-8 py-6 text-center">
                      <div className="flex items-center justify-center">
                        <span className="flex items-center gap-1.5 px-3 py-1 bg-emerald-50 text-emerald-600 rounded-lg text-[9px] font-black uppercase tracking-widest">
                          <Activity className="w-3 h-3" />
                          Active Link
                        </span>
                      </div>
                    </td>
                    <td className="px-8 py-6 text-right px-12">
                      <div className="flex items-center justify-end gap-3">
                        <button
                          onClick={() => handleEdit(mapping)}
                          className="flex items-center gap-2 px-5 py-2.5 bg-gray-900 text-white rounded-xl text-[10px] font-black uppercase tracking-widest hover:bg-black transition-all active:scale-95 shadow-lg shadow-black/5"
                        >
                          <Edit3 className="w-3.5 h-3.5" />
                          Recalibrate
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

      <MappingModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        onSuccess={fetchMappings}
        mapping={selectedMapping}
      />
    </MainLayout>
  );
}
