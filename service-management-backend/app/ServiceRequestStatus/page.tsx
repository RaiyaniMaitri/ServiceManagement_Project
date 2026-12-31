
'use client';

import React, { useState, useEffect } from 'react';
import MainLayout from '@/components/layout/MainLayout';
import {
  Activity,
  Plus,
  Search,
  RefreshCw,
  ShieldCheck,
  Lock,
  Unlock,
  MoreVertical,
  AlertCircle,
  Edit3
} from 'lucide-react';
import { cn } from '@/lib/utils';
import StatusModal from '@/components/modals/StatusModal';

interface ServiceRequestStatus {
  ServiceRequestStatusID: number;
  ServiceRequestStatusName: string;
  ServiceRequestStatusSystemName: string;
  IsOpen: boolean;
  IsNoFurtherActionRequired: boolean;
  Sequence: number | null;
  Created: string;
}

export default function ServiceRequestStatusPage() {
  const [statuses, setStatuses] = useState<ServiceRequestStatus[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [searchTerm, setSearchTerm] = useState('');

  // Modal states
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedStatus, setSelectedStatus] = useState<ServiceRequestStatus | null>(null);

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
      setError('Could not load lifecycle states.');
      console.error(err);
    } finally {
      setIsLoading(false);
    }
  };

  const handleEdit = (status: ServiceRequestStatus) => {
    setSelectedStatus(status);
    setIsModalOpen(true);
  };

  const handleAddNew = () => {
    setSelectedStatus(null);
    setIsModalOpen(true);
  };

  const filteredStatuses = statuses.filter(s =>
    s.ServiceRequestStatusName.toLowerCase().includes(searchTerm.toLowerCase()) ||
    s.ServiceRequestStatusSystemName.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <MainLayout>
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-black text-gray-900 tracking-tight">Status Master</h1>
          <p className="text-gray-500 font-medium tracking-tight">Define lifecycle protocols and workflow transition states.</p>
        </div>
        <div className="flex items-center gap-3">
          <button
            onClick={fetchStatuses}
            className="p-3 bg-white border border-gray-100 rounded-2xl text-gray-400 hover:text-blue-600 transition-all active:scale-95"
          >
            <RefreshCw className={cn("w-5 h-5", isLoading && "animate-spin")} />
          </button>
          <button
            onClick={handleAddNew}
            className="flex items-center gap-2 px-8 py-3 bg-indigo-600 rounded-2xl text-sm font-black text-white hover:bg-indigo-700 transition-all shadow-xl shadow-indigo-500/10 active:scale-95"
          >
            <Plus className="w-5 h-5" />
            New Lifecycle State
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-12">
        <div className="bg-white p-8 rounded-[2rem] border border-gray-100 shadow-sm flex items-center gap-6 group hover:border-indigo-100 transition-all cursor-default">
          <div className="w-14 h-14 bg-indigo-50 rounded-[1.25rem] flex items-center justify-center transition-all group-hover:bg-indigo-600">
            <Activity className="w-7 h-7 text-indigo-600 transition-colors group-hover:text-white" />
          </div>
          <div>
            <p className="text-[10px] font-black text-gray-400 uppercase tracking-[0.2em] leading-none mb-2">Total States</p>
            <p className="text-3xl font-black text-gray-900 leading-none">{statuses.length}</p>
          </div>
        </div>
      </div>

      <div className="bg-white rounded-[2.5rem] border border-gray-100 shadow-sm overflow-hidden mt-12 mb-8">
        <div className="p-8 border-b border-gray-50 flex flex-col md:flex-row gap-6 items-center justify-between bg-white relative z-10">
          <div className="relative flex-1 w-full">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
            <input
              type="text"
              placeholder="Identify state by name or system code..."
              className="w-full bg-gray-50 border-none rounded-2xl py-3.5 pl-11 pr-4 text-sm font-bold focus:ring-2 focus:ring-indigo-100 outline-none"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>
        </div>

        {isLoading ? (
          <div className="p-20 flex flex-col items-center justify-center gap-4">
            <RefreshCw className="w-10 h-10 text-indigo-600 animate-spin" />
            <p className="text-[10px] font-black text-gray-400 uppercase tracking-widest animate-pulse">Scanning Protocols...</p>
          </div>
        ) : error ? (
          <div className="p-20 flex flex-col items-center justify-center gap-4 text-center">
            <AlertCircle className="w-12 h-12 text-rose-500" />
            <div>
              <p className="text-sm font-black text-gray-900 uppercase">Protocol Access Failure</p>
              <p className="text-xs text-gray-400 font-bold mt-1">Unable to synchronize with Lifecycle Master.</p>
            </div>
            <button onClick={fetchStatuses} className="mt-4 px-6 py-2 bg-indigo-50 text-indigo-600 rounded-xl text-[10px] font-black uppercase tracking-widest hover:bg-indigo-100 transition-all">Retry Link</button>
          </div>
        ) : filteredStatuses.length === 0 ? (
          <div className="p-20 flex flex-col items-center justify-center gap-6 text-center">
            <div className="w-24 h-24 bg-gray-50 rounded-full flex items-center justify-center">
              <Activity className="w-12 h-12 text-gray-200" />
            </div>
            <div>
              <p className="text-sm font-black text-gray-400 uppercase tracking-widest">No signals detected</p>
              <p className="text-xs text-gray-400 mt-2 font-medium">Try broadening your search or initialize a new state.</p>
            </div>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left">
              <thead>
                <tr className="bg-gray-50/50">
                  <th className="px-8 py-5 text-[9px] font-black text-gray-400 uppercase tracking-widest text-center">Seq</th>
                  <th className="px-8 py-5 text-[9px] font-black text-gray-400 uppercase tracking-widest">Lifecycle State</th>
                  <th className="px-8 py-5 text-[9px] font-black text-gray-400 uppercase tracking-widest text-center">Access</th>
                  <th className="px-8 py-5 text-[9px] font-black text-gray-400 uppercase tracking-widest text-center">Protocol</th>
                  <th className="px-8 py-5 text-[9px] font-black text-gray-400 uppercase tracking-widest text-right px-12">Action</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-50">
                {filteredStatuses.map((status) => (
                  <tr key={status.ServiceRequestStatusID} className="group hover:bg-gray-50/30 transition-all">
                    <td className="px-8 py-6 text-center">
                      <span className="text-[10px] font-black text-indigo-600 bg-indigo-50 px-2.5 py-1 rounded-xl tracking-tighter">
                        {status.Sequence ?? '--'}
                      </span>
                    </td>
                    <td className="px-8 py-6 max-w-sm">
                      <p className="text-sm font-black text-gray-900 group-hover:text-indigo-600 transition-colors uppercase tracking-tight">{status.ServiceRequestStatusName}</p>
                      <p className="text-[10px] text-gray-400 mt-1 font-bold italic tracking-wider">{status.ServiceRequestStatusSystemName}</p>
                    </td>
                    <td className="px-8 py-6 text-center">
                      <div className="flex items-center justify-center gap-2">
                        {status.IsOpen ? (
                          <span className="flex items-center gap-1.5 px-3 py-1 bg-emerald-50 text-emerald-600 rounded-lg text-[9px] font-black uppercase tracking-widest">
                            <Unlock className="w-3 h-3" />
                            Open
                          </span>
                        ) : (
                          <span className="flex items-center gap-1.5 px-3 py-1 bg-gray-100 text-gray-400 rounded-lg text-[9px] font-black uppercase tracking-widest">
                            <Lock className="w-3 h-3" />
                            Locked
                          </span>
                        )}
                      </div>
                    </td>
                    <td className="px-8 py-6 text-center">
                      <div className="flex items-center justify-center gap-2">
                        {status.IsNoFurtherActionRequired ? (
                          <span className="flex items-center gap-1.5 px-3 py-1 bg-blue-50 text-blue-600 rounded-lg text-[9px] font-black uppercase tracking-widest">
                            <ShieldCheck className="w-3 h-3" />
                            Terminal
                          </span>
                        ) : (
                          <span className="flex items-center gap-1.5 px-3 py-1 bg-amber-50 text-amber-600 rounded-lg text-[9px] font-black uppercase tracking-widest">
                            <RefreshCw className="w-3 h-3" />
                            Active
                          </span>
                        )}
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

      <StatusModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        onSuccess={fetchStatuses}
        status={selectedStatus}
      />
    </MainLayout>
  );
}
