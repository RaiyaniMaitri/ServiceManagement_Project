'use client';

import React, { useState, useEffect } from 'react';
import MainLayout from '@/components/layout/MainLayout';
import {
  Building2,
  Plus,
  Search,
  RefreshCw,
  MoreVertical,
  Mail,
  Edit3,
  AlertCircle,
  Globe
} from 'lucide-react';
import { cn } from '@/lib/utils';
import DepartmentModal from '@/components/modals/DepartmentModal';

interface Department {
  ServiceDeptID: number;
  ServiceDeptName: string;
  Description: string | null;
  CCEmailToCSV: string | null;
  CampusName: string;
  UserName: string;
  Created: string;
}

export default function ServiceDeptMasterPage() {
  const [departments, setDepartments] = useState<Department[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [searchTerm, setSearchTerm] = useState('');

  // Modal states
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedDept, setSelectedDept] = useState<Department | null>(null);

  useEffect(() => {
    fetchDepartments();
  }, []);

  const fetchDepartments = async () => {
    setIsLoading(true);
    try {
      const res = await fetch('/api/masters/departments');
      if (!res.ok) throw new Error('Failed to fetch departments');
      const data = await res.json();
      setDepartments(data);
      setError(null);
    } catch (err) {
      setError('Could not Load Fulfilment Units.');
      console.error(err);
    } finally {
      setIsLoading(false);
    }
  };

  const handleEdit = (dept: Department) => {
    setSelectedDept(dept);
    setIsModalOpen(true);
  };

  const handleAddNew = () => {
    setSelectedDept(null);
    setIsModalOpen(true);
  };

  const filtered = departments.filter(d =>
    d.ServiceDeptName.toLowerCase().includes(searchTerm.toLowerCase()) ||
    (d.CCEmailToCSV && d.CCEmailToCSV.toLowerCase().includes(searchTerm.toLowerCase()))
  );

  return (
    <MainLayout>
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-black text-gray-900 tracking-tight italic uppercase">Fulfilment Units</h1>
          <p className="text-gray-500 font-medium tracking-tight uppercase text-[10px] mt-1 tracking-[0.2em]">Strategic operational departments and response centers.</p>
        </div>
        <div className="flex items-center gap-3">
          <button
            onClick={fetchDepartments}
            className="p-3 bg-white border border-gray-100 rounded-2xl text-gray-400 hover:text-blue-600 transition-all active:scale-95"
          >
            <RefreshCw className={cn("w-5 h-5", isLoading && "animate-spin")} />
          </button>
          <button
            onClick={handleAddNew}
            className="flex items-center gap-2 px-8 py-3 bg-blue-600 rounded-2xl text-sm font-black text-white hover:bg-blue-700 transition-all shadow-xl shadow-blue-500/10 active:scale-95"
          >
            <Plus className="w-5 h-5" />
            Establish New Unit
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-12">
        <div className="bg-white p-8 rounded-[2rem] border border-gray-100 shadow-sm flex items-center gap-6 group hover:border-blue-100 transition-all cursor-default">
          <div className="w-14 h-14 bg-blue-50 rounded-[1.25rem] flex items-center justify-center transition-all group-hover:bg-blue-600">
            <Building2 className="w-7 h-7 text-blue-600 transition-colors group-hover:text-white" />
          </div>
          <div>
            <p className="text-[10px] font-black text-gray-400 uppercase tracking-[0.2em] leading-none mb-2">Total Units</p>
            <p className="text-3xl font-black text-gray-900 leading-none">{departments.length}</p>
          </div>
        </div>
      </div>

      <div className="bg-white rounded-[2.5rem] border border-gray-100 shadow-sm overflow-hidden mt-12 mb-8">
        <div className="p-8 border-b border-gray-50 flex flex-col md:flex-row gap-6 items-center justify-between bg-white relative z-10">
          <div className="relative flex-1 w-full">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
            <input
              type="text"
              placeholder="Locate unit by name, email signature or campus..."
              className="w-full bg-gray-50 border-none rounded-2xl py-3.5 pl-11 pr-4 text-sm font-bold focus:ring-2 focus:ring-blue-100 outline-none"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>
        </div>

        {isLoading ? (
          <div className="p-20 flex flex-col items-center justify-center gap-4 text-center">
            <RefreshCw className="w-10 h-10 text-blue-600 animate-spin" />
            <p className="text-[10px] font-black text-gray-400 uppercase tracking-widest animate-pulse">Scanning Grid...</p>
          </div>
        ) : error ? (
          <div className="p-20 flex flex-col items-center justify-center gap-4 text-center">
            <AlertCircle className="w-12 h-12 text-rose-500" />
            <div>
              <p className="text-sm font-black text-gray-900 uppercase">Unit Registry Unavailable</p>
              <p className="text-xs text-gray-400 font-bold mt-1">Unable to synchronize with Department Master.</p>
            </div>
            <button onClick={fetchDepartments} className="mt-4 px-6 py-2 bg-blue-50 text-blue-600 rounded-xl text-[10px] font-black uppercase tracking-widest hover:bg-blue-100 transition-all">Retry Link</button>
          </div>
        ) : filtered.length === 0 ? (
          <div className="p-20 flex flex-col items-center justify-center gap-6 text-center">
            <div className="w-24 h-24 bg-gray-50 rounded-full flex items-center justify-center">
              <Building2 className="w-12 h-12 text-gray-200" />
            </div>
            <div>
              <p className="text-sm font-black text-gray-400 uppercase tracking-widest">No active units detected</p>
              <p className="text-xs text-gray-400 mt-2 font-medium">Try broadening your search or establish a new response center.</p>
            </div>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left">
              <thead>
                <tr className="bg-gray-50/50">
                  <th className="px-8 py-5 text-[9px] font-black text-gray-400 uppercase tracking-widest">Fulfilment Unit</th>
                  <th className="px-8 py-5 text-[9px] font-black text-gray-400 uppercase tracking-widest">Network / Campus</th>
                  <th className="px-8 py-5 text-[9px] font-black text-gray-400 uppercase tracking-widest">Communications</th>
                  <th className="px-8 py-5 text-[9px] font-black text-gray-400 uppercase tracking-widest text-right px-12">Action</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-50">
                {filtered.map((dept) => (
                  <tr key={dept.ServiceDeptID} className="group hover:bg-gray-50/30 transition-all">
                    <td className="px-8 py-6 max-w-sm">
                      <p className="text-sm font-black text-gray-900 group-hover:text-blue-600 transition-colors uppercase tracking-tight">{dept.ServiceDeptName}</p>
                      <p className="text-[10px] text-gray-400 mt-1 font-bold italic line-clamp-1">{dept.Description || 'Strategic operational fulfillment unit'}</p>
                    </td>
                    <td className="px-8 py-6">
                      <div className="flex items-center gap-2">
                        <Globe className="w-3.5 h-3.5 text-blue-500" />
                        <span className="text-[10px] font-black text-gray-600 uppercase tracking-widest">{dept.CampusName || 'Global Nexus'}</span>
                      </div>
                    </td>
                    <td className="px-8 py-6">
                      {dept.CCEmailToCSV ? (
                        <div className="flex items-center gap-2 text-gray-500 group-hover:text-blue-600">
                          <Mail className="w-4 h-4" />
                          <span className="text-[10px] font-bold tracking-tight truncate max-w-[150px]">{dept.CCEmailToCSV}</span>
                        </div>
                      ) : (
                        <span className="text-[9px] font-black text-gray-300 uppercase tracking-widest italic">Direct Line Only</span>
                      )}
                    </td>
                    <td className="px-8 py-6 text-right px-12">
                      <div className="flex items-center justify-end gap-3">
                        <button
                          onClick={() => handleEdit(dept)}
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

      <DepartmentModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        onSuccess={fetchDepartments}
        department={selectedDept}
      />
    </MainLayout>
  );
}
