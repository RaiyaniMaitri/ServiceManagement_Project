'use client';

import React, { useState, useEffect } from 'react';
import MainLayout from '@/components/layout/MainLayout';
import {
  Users,
  Plus,
  Search,
  RefreshCw,
  MoreVertical,
  Mail,
  Phone,
  Building2,
  ChevronRight,
  Briefcase,
  Edit3
} from 'lucide-react';
import { cn } from '@/lib/utils';
import StaffModal from '@/components/modals/StaffModal';

interface Staff {
  StaffID: number;
  StaffName: string;
  Phone: string | null;
  Email: string | null;
  Description: string | null;
  CampusID: number;
}

export default function PersonMasterPage() {
  const [staffList, setStaffList] = useState<Staff[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [searchTerm, setSearchTerm] = useState('');

  // Modal states
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedStaff, setSelectedStaff] = useState<Staff | null>(null);

  useEffect(() => {
    fetchStaff();
  }, []);

  const fetchStaff = async () => {
    setIsLoading(true);
    try {
      const res = await fetch('/api/masters/staff');
      if (!res.ok) throw new Error('Failed to fetch staff');
      const data = await res.json();
      setStaffList(data);
      setError(null);
    } catch (err) {
      setError('Could not load personnel data.');
      console.error(err);
    } finally {
      setIsLoading(false);
    }
  };

  const handleEdit = (staff: Staff) => {
    setSelectedStaff(staff);
    setIsModalOpen(true);
  };

  const handleAddNew = () => {
    setSelectedStaff(null);
    setIsModalOpen(true);
  };

  const filtered = staffList.filter(s =>
    s.StaffName.toLowerCase().includes(searchTerm.toLowerCase()) ||
    (s.Email && s.Email.toLowerCase().includes(searchTerm.toLowerCase()))
  );

  return (
    <MainLayout>
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-black text-gray-900 tracking-tight">Person Master</h1>
          <p className="text-gray-500 font-medium tracking-tight">Manage technicians, HODs, and specialized service personnel.</p>
        </div>
        <div className="flex items-center gap-3">
          <button
            onClick={fetchStaff}
            className="p-3 bg-white border border-gray-100 rounded-2xl text-gray-400 hover:text-blue-600 transition-all active:scale-95"
          >
            <RefreshCw className={cn("w-5 h-5", isLoading && "animate-spin")} />
          </button>
          <button
            onClick={handleAddNew}
            className="flex items-center gap-2 px-8 py-3 bg-blue-600 rounded-2xl text-sm font-black text-white hover:bg-blue-700 transition-all shadow-xl shadow-blue-500/10 active:scale-95"
          >
            <Plus className="w-5 h-5" />
            Hire Personnel
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-12">
        <div className="bg-white p-8 rounded-[2rem] border border-gray-100 shadow-sm flex items-center gap-6 group hover:border-blue-100 transition-all cursor-default">
          <div className="w-14 h-14 bg-blue-50 rounded-[1.25rem] flex items-center justify-center transition-all group-hover:bg-blue-600">
            <Users className="w-7 h-7 text-blue-600 transition-colors group-hover:text-white" />
          </div>
          <div>
            <p className="text-[10px] font-black text-gray-400 uppercase tracking-[0.2em] leading-none mb-2">Active Workforce</p>
            <p className="text-3xl font-black text-gray-900 leading-none">{staffList.length}</p>
          </div>
        </div>
      </div>

      <div className="bg-white rounded-[2.5rem] border border-gray-100 shadow-sm overflow-hidden mt-12 mb-8">
        <div className="p-6 border-b border-gray-50 bg-white relative z-10">
          <div className="relative max-w-md w-full">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
            <input
              type="text"
              placeholder="Identify personnel by name, email, or role..."
              className="w-full bg-gray-50 border-none rounded-2xl py-3.5 pl-11 pr-4 text-sm font-bold focus:ring-2 focus:ring-blue-100 outline-none"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>
        </div>

        {isLoading ? (
          <div className="p-20 flex flex-col items-center justify-center gap-4 text-center">
            <RefreshCw className="w-10 h-10 text-blue-600 animate-spin" />
            <p className="text-[10px] font-black text-gray-400 uppercase tracking-widest animate-pulse">Polling Global Workforce...</p>
          </div>
        ) : filtered.length === 0 ? (
          <div className="p-20 flex flex-col items-center justify-center gap-6 text-center">
            <div className="w-24 h-24 bg-gray-50 rounded-full flex items-center justify-center">
              <Users className="w-12 h-12 text-gray-200" />
            </div>
            <div>
              <p className="text-sm font-black text-gray-400 uppercase tracking-widest">Personnel directory is empty</p>
              <p className="text-xs text-gray-400 mt-2 font-medium">Try broadening your search or initiate a new hiring protocol.</p>
            </div>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 p-8">
            {filtered.map((staff) => (
              <div key={staff.StaffID} className="bg-white p-8 rounded-[2rem] border border-gray-100 shadow-sm hover:border-blue-200 hover:shadow-2xl hover:shadow-blue-500/5 transition-all group relative overflow-hidden">
                <div className="absolute top-0 right-0 w-24 h-24 bg-blue-50/50 rounded-bl-[4rem] -mr-8 -mt-8 group-hover:bg-blue-100/50 transition-colors" />

                <div className="flex items-start justify-between relative z-10 mb-6">
                  <div className="w-16 h-16 rounded-[1.5rem] bg-gradient-to-br from-blue-600 to-indigo-600 flex items-center justify-center text-white text-xl font-black shadow-lg shadow-blue-500/20 group-hover:scale-110 transition-transform">
                    {staff.StaffName.substring(0, 2).toUpperCase()}
                  </div>
                  <div className="flex items-center gap-2">
                    <button
                      onClick={() => handleEdit(staff)}
                      className="p-2.5 bg-gray-50 text-gray-400 hover:text-blue-600 hover:bg-white border border-transparent hover:border-gray-100 rounded-xl transition-all shadow-sm"
                    >
                      <Edit3 className="w-4 h-4" />
                    </button>
                    <button className="p-2.5 bg-gray-50 text-gray-400 hover:text-gray-900 border border-transparent rounded-xl transition-all">
                      <MoreVertical className="w-4 h-4" />
                    </button>
                  </div>
                </div>

                <h3 className="text-lg font-black text-gray-900 group-hover:text-blue-600 transition-colors mb-1 uppercase tracking-tight">{staff.StaffName}</h3>
                <div className="flex items-center gap-2 mb-8">
                  <Briefcase className="w-3.5 h-3.5 text-blue-500" />
                  <p className="text-[10px] font-black text-gray-400 uppercase tracking-widest italic">{staff.Description || 'Strategic Workforce Link'}</p>
                </div>

                <div className="space-y-4 pt-6 border-t border-gray-50">
                  <div className="flex items-center gap-4 text-gray-500 group/item">
                    <div className="w-8 h-8 rounded-xl bg-gray-50 flex items-center justify-center group-hover/item:bg-blue-50 transition-colors">
                      <Mail className="w-3.5 h-3.5 group-hover/item:text-blue-600" />
                    </div>
                    <span className="text-[11px] font-bold truncate group-hover/item:text-gray-900 transition-colors">{staff.Email || 'No verified email'}</span>
                  </div>
                  <div className="flex items-center gap-4 text-gray-500 group/item">
                    <div className="w-8 h-8 rounded-xl bg-gray-50 flex items-center justify-center group-hover/item:bg-blue-50 transition-colors">
                      <Phone className="w-3.5 h-3.5 group-hover/item:text-blue-600" />
                    </div>
                    <span className="text-[11px] font-bold group-hover/item:text-gray-900 transition-colors">{staff.Phone || 'Terminated Signal'}</span>
                  </div>
                  <div className="flex items-center gap-4 text-gray-500 group/item">
                    <div className="w-8 h-8 rounded-xl bg-gray-50 flex items-center justify-center group-hover/item:bg-blue-50 transition-colors">
                      <Building2 className="w-3.5 h-3.5 group-hover/item:text-blue-600" />
                    </div>
                    <span className="text-[11px] font-black uppercase tracking-widest group-hover/item:text-gray-900 transition-colors">Campus Node {staff.CampusID}</span>
                  </div>
                </div>

                <button
                  onClick={() => handleEdit(staff)}
                  className="mt-10 w-full py-4 bg-gray-50 group-hover:bg-blue-600 group-hover:text-white rounded-2xl text-[10px] font-black text-gray-400 uppercase tracking-widest transition-all flex items-center justify-center gap-2 shadow-sm group-hover:shadow-xl group-hover:shadow-blue-500/20"
                >
                  Configure Matrix Permissions
                  <ChevronRight className="w-3 h-3" />
                </button>
              </div>
            ))}
          </div>
        )}
      </div>

      <StaffModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        onSuccess={fetchStaff}
        staff={selectedStaff}
      />
    </MainLayout>
  );
}
