'use client';

import React, { useState, useEffect } from 'react';
import { X, Building2, Save, Trash2, RefreshCw } from 'lucide-react';
import { cn } from '@/lib/utils';

interface DepartmentModalProps {
    isOpen: boolean;
    onClose: () => void;
    onSuccess: () => void;
    department?: any; // If present, it's Edit mode
}

export default function DepartmentModal({ isOpen, onClose, onSuccess, department }: DepartmentModalProps) {
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [formData, setFormData] = useState({
        ServiceDeptName: '',
        Description: '',
        CCEmailToCSV: '',
    });

    useEffect(() => {
        if (department) {
            setFormData({
                ServiceDeptName: department.ServiceDeptName || '',
                Description: department.Description || '',
                CCEmailToCSV: department.CCEmailToCSV || '',
            });
        } else {
            setFormData({
                ServiceDeptName: '',
                Description: '',
                CCEmailToCSV: '',
            });
        }
    }, [department, isOpen]);

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setIsSubmitting(true);
        try {
            const url = department
                ? `/api/masters/departments/${department.ServiceDeptID}`
                : `/api/masters/departments`;

            const res = await fetch(url, {
                method: department ? 'PATCH' : 'POST',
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
        if (!department || !confirm('Are you sure you want to delete this department?')) return;

        setIsSubmitting(true);
        try {
            const res = await fetch(`/api/masters/departments/${department.ServiceDeptID}`, {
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

            <div className="relative w-full max-w-lg bg-white rounded-[2.5rem] shadow-2xl overflow-hidden animate-in zoom-in-95 duration-300">
                <div className="p-8 border-b border-gray-50 flex items-center justify-between">
                    <div className="flex items-center gap-4">
                        <div className="w-12 h-12 bg-blue-50 rounded-2xl flex items-center justify-center">
                            <Building2 className="w-6 h-6 text-blue-600" />
                        </div>
                        <div>
                            <h2 className="text-xl font-black text-gray-900 tracking-tight">
                                {department ? 'Update Department' : 'New Department'}
                            </h2>
                            <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">Master Data Configuration</p>
                        </div>
                    </div>
                    <button onClick={onClose} className="p-2 hover:bg-gray-50 rounded-xl transition-colors text-gray-400">
                        <X className="w-6 h-6" />
                    </button>
                </div>

                <form onSubmit={handleSubmit} className="p-8 space-y-6">
                    <div className="space-y-2">
                        <label className="text-[10px] font-black text-gray-400 uppercase tracking-widest">Department Name</label>
                        <input
                            type="text"
                            required
                            className="w-full bg-gray-50 border-none rounded-2xl py-4 px-6 text-sm font-bold focus:ring-2 focus:ring-blue-100 outline-none"
                            placeholder="e.g. IT Support, Facilities"
                            value={formData.ServiceDeptName}
                            onChange={(e) => setFormData({ ...formData, ServiceDeptName: e.target.value })}
                        />
                    </div>

                    <div className="space-y-2">
                        <label className="text-[10px] font-black text-gray-400 uppercase tracking-widest">Description</label>
                        <textarea
                            className="w-full bg-gray-50 border-none rounded-2xl py-4 px-6 text-sm font-bold focus:ring-2 focus:ring-blue-100 outline-none min-h-[100px] resize-none"
                            placeholder="Optional unit description..."
                            value={formData.Description}
                            onChange={(e) => setFormData({ ...formData, Description: e.target.value })}
                        />
                    </div>

                    <div className="space-y-2">
                        <label className="text-[10px] font-black text-gray-400 uppercase tracking-widest">CC Email Notifications (CSV)</label>
                        <input
                            type="text"
                            className="w-full bg-gray-50 border-none rounded-2xl py-4 px-6 text-sm font-bold focus:ring-2 focus:ring-blue-100 outline-none"
                            placeholder="admin@corp.com, alerts@corp.com"
                            value={formData.CCEmailToCSV}
                            onChange={(e) => setFormData({ ...formData, CCEmailToCSV: e.target.value })}
                        />
                    </div>

                    <div className="flex items-center justify-between pt-4">
                        {department ? (
                            <button
                                type="button"
                                onClick={handleDelete}
                                disabled={isSubmitting}
                                className="flex items-center gap-2 px-6 py-3 text-rose-500 hover:bg-rose-50 rounded-2xl text-sm font-bold transition-all active:scale-95"
                            >
                                <Trash2 className="w-4 h-4" />
                                Delete
                            </button>
                        ) : <div />}

                        <button
                            type="submit"
                            disabled={isSubmitting}
                            className="flex items-center gap-2 px-8 py-3 bg-blue-600 text-white rounded-2xl text-sm font-black shadow-xl shadow-blue-500/10 hover:bg-blue-700 transition-all active:scale-95"
                        >
                            {isSubmitting ? <RefreshCw className="w-4 h-4 animate-spin" /> : <Save className="w-4 h-4" />}
                            {department ? 'Propagate Changes' : 'Initialize Unit'}
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
}
