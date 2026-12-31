'use client';

import React, { useState, useEffect } from 'react';
import { X, UserCheck, Save, Trash2, RefreshCw, Building2, Calendar, ShieldCheck } from 'lucide-react';
import { cn } from '@/lib/utils';

interface DeptPersonModalProps {
    isOpen: boolean;
    onClose: () => void;
    onSuccess: () => void;
    deptPerson?: any; // If present, it's Edit mode
}

export default function DeptPersonModal({ isOpen, onClose, onSuccess, deptPerson }: DeptPersonModalProps) {
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [depts, setDepts] = useState<any[]>([]);
    const [staffList, setStaffList] = useState<any[]>([]);
    
    const [formData, setFormData] = useState({
        ServiceDeptID: '',
        StaffID: '',
        FromDate: new Date().toISOString().split('T')[0],
        ToDate: '',
        Description: '',
        IsHODStaff: false,
    });

    useEffect(() => {
        if (isOpen) {
            fetchDepts();
            fetchStaff();
        }
    }, [isOpen]);

    useEffect(() => {
        if (deptPerson) {
            setFormData({
                ServiceDeptID: deptPerson.ServiceDeptID?.toString() || '',
                StaffID: deptPerson.StaffID?.toString() || '',
                FromDate: deptPerson.FromDate ? new Date(deptPerson.FromDate).toISOString().split('T')[0] : new Date().toISOString().split('T')[0],
                ToDate: deptPerson.ToDate ? new Date(deptPerson.ToDate).toISOString().split('T')[0] : '',
                Description: deptPerson.Description || '',
                IsHODStaff: deptPerson.IsHODStaff === "Yes" || deptPerson.IsHODStaff === true,
            });
        } else {
            setFormData({
                ServiceDeptID: '',
                StaffID: '',
                FromDate: new Date().toISOString().split('T')[0],
                ToDate: '',
                Description: '',
                IsHODStaff: false,
            });
        }
    }, [deptPerson, isOpen]);

    const fetchDepts = async () => {
        try {
            const res = await fetch('/api/masters/departments');
            if (res.ok) setDepts(await res.json());
        } catch (error) {
            console.error('Failed to fetch departments:', error);
        }
    };

    const fetchStaff = async () => {
        try {
            const res = await fetch('/api/masters/staff');
            if (res.ok) setStaffList(await res.json());
        } catch (error) {
            console.error('Failed to fetch staff:', error);
        }
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setIsSubmitting(true);
        try {
            const url = deptPerson
                ? `/api/masters/dept-persons/${deptPerson.ServiceDeptPersonID}`
                : `/api/masters/dept-persons`;

            const res = await fetch(url, {
                method: deptPerson ? 'PATCH' : 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                    ...formData,
                    ServiceDeptID: parseInt(formData.ServiceDeptID),
                    StaffID: parseInt(formData.StaffID),
                    ToDate: formData.ToDate || null,
                }),
            });

            if (res.ok) {
                onSuccess();
                onClose();
            }
        } catch (error) {
            console.error(error);
        } finally {
            setIsSubmitting(false);
        }
    };

    const handleDelete = async () => {
        if (!deptPerson || !confirm('Are you sure you want to remove this department mapping?')) return;

        setIsSubmitting(true);
        try {
            const res = await fetch(`/api/masters/dept-persons/${deptPerson.ServiceDeptPersonID}`, {
                method: 'DELETE',
            });
            if (res.ok) {
                onSuccess();
                onClose();
            }
        } catch (error) {
            console.error(error);
        } finally {
            setIsSubmitting(false);
        }
    };

    if (!isOpen) return null;

    return (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
            <div className="absolute inset-0 bg-gray-900/60 backdrop-blur-sm animate-in fade-in duration-300" onClick={onClose} />

            <div className="relative w-full max-w-xl bg-white rounded-[2.5rem] shadow-2xl overflow-hidden animate-in zoom-in-95 duration-300">
                <div className="p-8 border-b border-gray-50 flex items-center justify-between">
                    <div className="flex items-center gap-4">
                        <div className="w-12 h-12 bg-indigo-50 rounded-2xl flex items-center justify-center">
                            <UserCheck className="w-6 h-6 text-indigo-600" />
                        </div>
                        <div>
                            <h2 className="text-xl font-black text-gray-900 tracking-tight italic uppercase">
                                {deptPerson ? 'Modify Assignment' : 'New Dept Assignment'}
                            </h2>
                            <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest mt-1">Personnel Unit Mapping</p>
                        </div>
                    </div>
                    <button onClick={onClose} className="p-2 hover:bg-gray-50 rounded-xl transition-colors text-gray-400">
                        <X className="w-6 h-6" />
                    </button>
                </div>

                <form onSubmit={handleSubmit} className="p-8 space-y-6">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <div className="space-y-2">
                            <label className="text-[10px] font-black text-gray-400 uppercase tracking-widest">Fulfilment Unit</label>
                            <div className="relative">
                                <Building2 className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                                <select
                                    required
                                    className="w-full bg-gray-50 border-none rounded-2xl py-4 pl-12 pr-6 text-sm font-bold focus:ring-2 focus:ring-indigo-100 outline-none appearance-none"
                                    value={formData.ServiceDeptID}
                                    onChange={(e) => setFormData({ ...formData, ServiceDeptID: e.target.value })}
                                >
                                    <option value="">Select Unit...</option>
                                    {depts.map((d) => (
                                        <option key={d.ServiceDeptID} value={d.ServiceDeptID}>{d.ServiceDeptName}</option>
                                    ))}
                                </select>
                            </div>
                        </div>

                        <div className="space-y-2">
                            <label className="text-[10px] font-black text-gray-400 uppercase tracking-widest">Target Personnel</label>
                            <div className="relative">
                                <UserCheck className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                                <select
                                    required
                                    className="w-full bg-gray-50 border-none rounded-2xl py-4 pl-12 pr-6 text-sm font-bold focus:ring-2 focus:ring-indigo-100 outline-none appearance-none"
                                    value={formData.StaffID}
                                    onChange={(e) => setFormData({ ...formData, StaffID: e.target.value })}
                                >
                                    <option value="">Select Operative...</option>
                                    {staffList.map((s) => (
                                        <option key={s.StaffID} value={s.StaffID}>{s.StaffName}</option>
                                    ))}
                                </select>
                            </div>
                        </div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <div className="space-y-2">
                            <label className="text-[10px] font-black text-gray-400 uppercase tracking-widest">Activation Date</label>
                            <div className="relative">
                                <Calendar className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                                <input
                                    type="date"
                                    required
                                    className="w-full bg-gray-50 border-none rounded-2xl py-4 pl-12 pr-6 text-sm font-bold focus:ring-2 focus:ring-indigo-100 outline-none"
                                    value={formData.FromDate}
                                    onChange={(e) => setFormData({ ...formData, FromDate: e.target.value })}
                                />
                            </div>
                        </div>
                        <div className="space-y-2">
                            <label className="text-[10px] font-black text-gray-400 uppercase tracking-widest">Expiration (Optional)</label>
                            <div className="relative">
                                <Calendar className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                                <input
                                    type="date"
                                    className="w-full bg-gray-50 border-none rounded-2xl py-4 pl-12 pr-6 text-sm font-bold focus:ring-2 focus:ring-indigo-100 outline-none"
                                    value={formData.ToDate}
                                    onChange={(e) => setFormData({ ...formData, ToDate: e.target.value })}
                                />
                            </div>
                        </div>
                    </div>

                    <div className="space-y-2">
                        <label className="text-[10px] font-black text-gray-400 uppercase tracking-widest">Assignment Role Description</label>
                        <textarea
                            className="w-full bg-gray-50 border-none rounded-2xl py-4 px-6 text-sm font-bold focus:ring-2 focus:ring-indigo-100 outline-none min-h-[80px] resize-none"
                            placeholder="Specify responsibilities for this unit assignment..."
                            value={formData.Description}
                            onChange={(e) => setFormData({ ...formData, Description: e.target.value })}
                        />
                    </div>

                    <div className="flex items-center gap-4">
                        <button
                            type="button"
                            onClick={() => setFormData({ ...formData, IsHODStaff: !formData.IsHODStaff })}
                            className={cn(
                                "flex-1 flex items-center justify-center gap-3 p-4 rounded-2xl border-2 transition-all duration-300",
                                formData.IsHODStaff 
                                    ? "bg-indigo-50 border-indigo-200 text-indigo-700 shadow-lg shadow-indigo-500/10" 
                                    : "bg-white border-gray-100 text-gray-400 grayscale"
                            )}
                        >
                            <ShieldCheck className="w-5 h-5" />
                            <span className="text-[10px] font-bold uppercase tracking-widest">Assign as HOD / Approver</span>
                        </button>
                    </div>

                    <div className="flex items-center justify-between pt-4">
                        {deptPerson ? (
                            <button
                                type="button"
                                onClick={handleDelete}
                                disabled={isSubmitting}
                                className="flex items-center gap-2 px-6 py-3 text-rose-500 hover:bg-rose-50 rounded-2xl text-sm font-bold transition-all active:scale-95"
                            >
                                <Trash2 className="w-4 h-4" />
                                Remove Link
                            </button>
                        ) : <div />}

                        <button
                            type="submit"
                            disabled={isSubmitting}
                            className="flex items-center gap-2 px-8 py-3 bg-indigo-600 text-white rounded-2xl text-sm font-black shadow-xl shadow-indigo-500/10 hover:bg-indigo-700 transition-all active:scale-95 ml-auto uppercase tracking-widest"
                        >
                            {isSubmitting ? <RefreshCw className="w-4 h-4 animate-spin" /> : <Save className="w-4 h-4" />}
                            {deptPerson ? 'Propagate Link' : 'Forge Link'}
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
}
