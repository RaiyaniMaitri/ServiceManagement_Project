'use client';

import React, { useState, useEffect } from 'react';
import MainLayout from '@/components/layout/MainLayout';
import {
  UserCheck,
  Plus,
  Search,
  RefreshCw,
  MoreVertical,
  Building2,
  Calendar,
  ShieldCheck,
  Edit3,
  AlertCircle,
  Activity
} from 'lucide-react';
import { cn } from '@/lib/utils';
import DeptPersonModal from '@/components/modals/DeptPersonModal';

interface DeptPerson {
  ServiceDeptPersonID: number;
  ServiceDeptID: number;
  StaffID: number;
  ServiceDeptName: string;
  StaffName: string;
  FromDate: string;
  ToDate: string | null;
  IsHODStaff: string | boolean;
  Description: string | null;
  Created: string;
}

export default function DeptPersonMasterPage() {
  const [deptPersons, setDeptPersons] = useState<DeptPerson[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [searchTerm, setSearchTerm] = useState('');

  // Modal states
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedDeptPerson, setSelectedDeptPerson] = useState<DeptPerson | null>(null);

  useEffect(() => {
    fetchDeptPersons();
  }, []);

  const fetchDeptPersons = async () => {
    setIsLoading(true);
    try {
      const res = await fetch('/api/masters/dept-persons');
      if (!res.ok) throw new Error('Failed to fetch department personnel mappings');
      const data = await res.json();
      setDeptPersons(data);
      setError(null);
    } catch (err) {
      setError('Could not Load Personnel Matrix.');
      console.error(err);
    } finally {
      setIsLoading(false);
    }
  };

  const handleEdit = (dp: DeptPerson) => {
    setSelectedDeptPerson(dp);
    setIsModalOpen(true);
  };

  const handleAddNew = () => {
    setSelectedDeptPerson(null);
    setIsModalOpen(true);
  };

  const filtered = deptPersons.filter(dp =>
    dp.StaffName.toLowerCase().includes(searchTerm.toLowerCase()) ||
    dp.ServiceDeptName.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <MainLayout>
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-black text-gray-900 tracking-tight italic uppercase">Personnel Matrix</h1>
          <p className="text-gray-500 font-medium tracking-tight uppercase text-[10px] mt-1 tracking-[0.2em]">Map staff members to strategic fulfilment units and leadership roles.</p>
        </div>
        <div className="flex items-center gap-3">
          <button
            onClick={fetchDeptPersons}
            className="p-3 bg-white border border-gray-100 rounded-2xl text-gray-400 hover:text-indigo-600 transition-all active:scale-95"
          >
            <RefreshCw className={cn("w-5 h-5", isLoading && "animate-spin")} />
          </button>
          <button
            onClick={handleAddNew}
            className="flex items-center gap-2 px-8 py-3 bg-indigo-600 rounded-2xl text-sm font-black text-white hover:bg-indigo-700 transition-all shadow-xl shadow-indigo-500/10 active:scale-95"
          >
            <Plus className="w-5 h-5" />
            Establish Personnel Mapping
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-12">
        <div className="bg-white p-8 rounded-[2rem] border border-gray-100 shadow-sm flex items-center gap-6 group hover:border-indigo-100 transition-all cursor-default">
          <div className="w-14 h-14 bg-indigo-50 rounded-[1.25rem] flex items-center justify-center transition-all group-hover:bg-indigo-600">
            <UserCheck className="w-7 h-7 text-indigo-600 transition-colors group-hover:text-white" />
          </div>
          <div>
            <p className="text-[10px] font-black text-gray-400 uppercase tracking-[0.2em] leading-none mb-2">Mapped Personnel</p>
            <p className="text-3xl font-black text-gray-900 leading-none">{deptPersons.length}</p>
          </div>
        </div>
      </div>

      <div className="bg-white rounded-[2.5rem] border border-gray-100 shadow-sm overflow-hidden mt-12 mb-8">
        <div className="p-8 border-b border-gray-50 flex flex-col md:flex-row gap-6 items-center justify-between bg-white relative z-10">
          <div className="relative flex-1 w-full">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
            <input
              type="text"
              placeholder="Search by operative name or unit designation..."
              className="w-full bg-gray-50 border-none rounded-2xl py-3.5 pl-11 pr-4 text-sm font-bold focus:ring-2 focus:ring-indigo-100 outline-none"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>
        </div>

        {isLoading ? (
          <div className="p-20 flex flex-col items-center justify-center gap-4 text-center">
            <RefreshCw className="w-10 h-10 text-indigo-600 animate-spin" />
            <p className="text-[10px] font-black text-gray-400 uppercase tracking-widest animate-pulse">Scanning Neural Links...</p>
          </div>
        ) : error ? (
          <div className="p-20 flex flex-col items-center justify-center gap-4 text-center">
            <AlertCircle className="w-12 h-12 text-rose-500" />
            <div>
              <p className="text-sm font-black text-gray-900 uppercase">Personnel Link Failure</p>
              <p className="text-xs text-gray-400 font-bold mt-1">Unable to synchronize with Dept Person Master.</p>
            </div>
            <button onClick={fetchDeptPersons} className="mt-4 px-6 py-2 bg-indigo-50 text-indigo-600 rounded-xl text-[10px] font-black uppercase tracking-widest hover:bg-indigo-100 transition-all">Retry Link</button>
          </div>
        ) : filtered.length === 0 ? (
          <div className="p-20 flex flex-col items-center justify-center gap-6 text-center">
            <div className="w-24 h-24 bg-gray-50 rounded-full flex items-center justify-center">
              <UserCheck className="w-12 h-12 text-gray-200" />
            </div>
            <div>
              <p className="text-sm font-black text-gray-400 uppercase tracking-widest">No active personnel links</p>
              <p className="text-xs text-gray-400 mt-2 font-medium">Try broadening your search or establish a new operative mapping.</p>
            </div>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left">
              <thead>
                <tr className="bg-gray-50/50">
                  <th className="px-8 py-5 text-[9px] font-black text-gray-400 uppercase tracking-widest">Operative Profile</th>
                  <th className="px-8 py-5 text-[9px] font-black text-gray-400 uppercase tracking-widest">Strategic Unit</th>
                  <th className="px-8 py-5 text-[9px] font-black text-gray-400 uppercase tracking-widest">Duration / Span</th>
                  <th className="px-8 py-5 text-[9px] font-black text-gray-400 uppercase tracking-widest text-right px-12">Action</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-50">
                {filtered.map((dp) => (
                  <tr key={dp.ServiceDeptPersonID} className="group hover:bg-gray-50/30 transition-all">
                    <td className="px-8 py-6 max-w-sm">
                      <div className="flex items-center gap-3">
                        <div>
                          <p className="text-sm font-black text-gray-900 group-hover:text-indigo-600 transition-colors uppercase tracking-tight">{dp.StaffName}</p>
                          {(dp.IsHODStaff === "Yes" || dp.IsHODStaff === true) && (
                            <span className="inline-flex items-center gap-1 mt-1 px-2 py-0.5 bg-rose-50 text-rose-600 rounded-md text-[8px] font-black uppercase tracking-widest">
                              <ShieldCheck className="w-2.5 h-2.5" />
                              Head of Unit
                            </span>
                          )}
                        </div>
                      </div>
                    </td>
                    <td className="px-8 py-6">
                      <div className="flex items-center gap-2">
                        <Building2 className="w-3.5 h-3.5 text-indigo-500" />
                        <span className="text-[10px] font-black text-gray-600 uppercase tracking-widest">{dp.ServiceDeptName}</span>
                      </div>
                    </td>
                    <td className="px-8 py-6">
                      <div className="flex flex-col gap-1">
                        <div className="flex items-center gap-2 text-gray-500">
                          <Calendar className="w-3.5 h-3.5" />
                          <span className="text-[10px] font-bold tracking-tight">Active since {new Date(dp.FromDate).toLocaleDateString()}</span>
                        </div>
                        {dp.ToDate && (
                          <p className="text-[9px] text-gray-400 font-bold uppercase tracking-widest pl-5 italic">Expires: {new Date(dp.ToDate).toLocaleDateString()}</p>
                        )}
                      </div>
                    </td>
                    <td className="px-8 py-6 text-right px-12">
                      <div className="flex items-center justify-end gap-3">
                        <button
                          onClick={() => handleEdit(dp)}
                          className="flex items-center gap-2 px-5 py-2.5 bg-gray-900 text-white rounded-xl text-[10px] font-black uppercase tracking-widest hover:bg-black transition-all active:scale-95 shadow-lg shadow-black/5"
                        >
                          <Edit3 className="w-3.5 h-3.5" />
                          Calibrate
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

      <DeptPersonModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        onSuccess={fetchDeptPersons}
        deptPerson={selectedDeptPerson}
      />
    </MainLayout>
  );
}
