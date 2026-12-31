'use client';

import React, { useState, useEffect } from 'react';
import { X, UserPlus, Save, Trash2, RefreshCw, Mail, Phone, Building2, AlignLeft } from 'lucide-react';
import { cn } from '@/lib/utils';

interface StaffModalProps {
    isOpen: boolean;
    onClose: () => void;
    onSuccess: () => void;
    staff?: any; // If present, it's Edit mode
}

export default function StaffModal({ isOpen, onClose, onSuccess, staff }: StaffModalProps) {
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [campuses, setCampuses] = useState<any[]>([]);
    const [formData, setFormData] = useState({
        StaffName: '',
        Email: '',
        Phone: '',
        Description: '',
        CampusID: 1,
    });

    useEffect(() => {
        if (isOpen) {
            fetchCampuses();
        }
    }, [isOpen]);

    useEffect(() => {
        if (staff) {
            setFormData({
                StaffName: staff.StaffName || '',
                Email: staff.Email || '',
                Phone: staff.Phone || '',
                Description: staff.Description || '',
                CampusID: staff.CampusID || 1,
            });
        } else {
            setFormData({
                StaffName: '',
                Email: '',
                Phone: '',
                Description: '',
                CampusID: 1,
            });
        }
    }, [staff, isOpen]);

    const fetchCampuses = async () => {
        try {
            const res = await fetch('/api/masters/campus');
            if (res.ok) {
                const data = await res.json();
                setCampuses(data);
            }
        } catch (error) {
            console.error('Failed to fetch campuses:', error);
        }
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setIsSubmitting(true);
        try {
            const url = staff
                ? `/api/masters/staff/${staff.StaffID}`
                : `/api/masters/staff`;

            const res = await fetch(url, {
                method: staff ? 'PATCH' : 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(formData),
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
        if (!staff || !confirm('Are you sure you want to terminate this personnel record?')) return;

        setIsSubmitting(true);
        try {
            const res = await fetch(`/api/masters/staff/${staff.StaffID}`, {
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
                        <div className="w-12 h-12 bg-blue-50 rounded-2xl flex items-center justify-center">
                            <UserPlus className="w-6 h-6 text-blue-600" />
                        </div>
                        <div>
                            <h2 className="text-xl font-black text-gray-900 tracking-tight">
                                {staff ? 'Update Workforce Profile' : 'Hire New Personnel'}
                            </h2>
                            <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">Personnel Matrix Configuration</p>
                        </div>
                    </div>
                    <button onClick={onClose} className="p-2 hover:bg-gray-50 rounded-xl transition-colors text-gray-400">
                        <X className="w-6 h-6" />
                    </button>
                </div>

                <form onSubmit={handleSubmit} className="p-8 space-y-6">
                    <div className="space-y-2">
                        <label className="text-[10px] font-black text-gray-400 uppercase tracking-widest">Full Name / Signature</label>
                        <div className="relative">
                            <AlignLeft className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                            <input
                                type="text"
                                required
                                className="w-full bg-gray-50 border-none rounded-2xl py-4 pl-12 pr-6 text-sm font-bold focus:ring-2 focus:ring-blue-100 outline-none"
                                placeholder="e.g. Dr. Sarah Connor"
                                value={formData.StaffName}
                                onChange={(e) => setFormData({ ...formData, StaffName: e.target.value })}
                            />
                        </div>
                    </div>

                    <div className="grid grid-cols-2 gap-6">
                        <div className="space-y-2">
                            <label className="text-[10px] font-black text-gray-400 uppercase tracking-widest">Email Address</label>
                            <div className="relative">
                                <Mail className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                                <input
                                    type="email"
                                    className="w-full bg-gray-50 border-none rounded-2xl py-4 pl-12 pr-6 text-sm font-bold focus:ring-2 focus:ring-blue-100 outline-none"
                                    placeholder="sarah.c@corp.com"
                                    value={formData.Email}
                                    onChange={(e) => setFormData({ ...formData, Email: e.target.value })}
                                />
                            </div>
                        </div>
                        <div className="space-y-2">
                            <label className="text-[10px] font-black text-gray-400 uppercase tracking-widest">Phone Pulse</label>
                            <div className="relative">
                                <Phone className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                                <input
                                    type="text"
                                    className="w-full bg-gray-50 border-none rounded-2xl py-4 pl-12 pr-6 text-sm font-bold focus:ring-2 focus:ring-blue-100 outline-none"
                                    placeholder="+1 234 567 890"
                                    value={formData.Phone}
                                    onChange={(e) => setFormData({ ...formData, Phone: e.target.value })}
                                />
                            </div>
                        </div>
                    </div>

                    <div className="grid grid-cols-2 gap-6">
                        <div className="space-y-2">
                            <label className="text-[10px] font-black text-gray-400 uppercase tracking-widest">Campus Node</label>
                            <div className="relative">
                                <Building2 className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                                <select
                                    required
                                    className="w-full bg-gray-50 border-none rounded-2xl py-4 pl-12 pr-6 text-sm font-bold focus:ring-2 focus:ring-blue-100 outline-none appearance-none cursor-pointer"
                                    value={formData.CampusID}
                                    onChange={(e) => setFormData({ ...formData, CampusID: parseInt(e.target.value) })}
                                >
                                    {campuses.map((c) => (
                                        <option key={c.CampusID} value={c.CampusID}>{c.CampusName}</option>
                                    ))}
                                </select>
                            </div>
                        </div>
                    </div>

                    <div className="space-y-2">
                        <label className="text-[10px] font-black text-gray-400 uppercase tracking-widest">Professional Summary</label>
                        <textarea
                            className="w-full bg-gray-50 border-none rounded-2xl py-4 px-6 text-sm font-bold focus:ring-2 focus:ring-blue-100 outline-none min-h-[100px] resize-none"
                            placeholder="Briefly describe roles or specializations..."
                            value={formData.Description}
                            onChange={(e) => setFormData({ ...formData, Description: e.target.value })}
                        />
                    </div>

                    <div className="flex items-center justify-between pt-4">
                        {staff ? (
                            <button
                                type="button"
                                onClick={handleDelete}
                                disabled={isSubmitting}
                                className="flex items-center gap-2 px-6 py-3 text-rose-500 hover:bg-rose-50 rounded-2xl text-sm font-bold transition-all active:scale-95"
                            >
                                <Trash2 className="w-4 h-4" />
                                Terminate
                            </button>
                        ) : <div />}

                        <button
                            type="submit"
                            disabled={isSubmitting}
                            className="flex items-center gap-2 px-8 py-3 bg-blue-600 text-white rounded-2xl text-sm font-black shadow-xl shadow-blue-500/10 hover:bg-blue-700 transition-all active:scale-95"
                        >
                            {isSubmitting ? <RefreshCw className="w-4 h-4 animate-spin" /> : <Save className="w-4 h-4" />}
                            {staff ? 'Sync Profile' : 'Initiate Hiring'}
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
}
