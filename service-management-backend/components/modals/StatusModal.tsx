'use client';

import React, { useState, useEffect } from 'react';
import { X, ShieldCheck, Save, Trash2, RefreshCw, Lock, Unlock, Zap } from 'lucide-react';
import { cn } from '@/lib/utils';

interface StatusModalProps {
    isOpen: boolean;
    onClose: () => void;
    onSuccess: () => void;
    status?: any; // If present, it's Edit mode
}

export default function StatusModal({ isOpen, onClose, onSuccess, status }: StatusModalProps) {
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [formData, setFormData] = useState({
        ServiceRequestStatusName: '',
        ServiceRequestStatusSystemName: '',
        Sequence: 0,
        Description: '',
        IsOpen: true,
        IsNoFurtherActionRequired: false,
        IsAllowedForTechnician: true,
    });

    useEffect(() => {
        if (status) {
            setFormData({
                ServiceRequestStatusName: status.ServiceRequestStatusName || '',
                ServiceRequestStatusSystemName: status.ServiceRequestStatusSystemName || '',
                Sequence: status.Sequence || 0,
                Description: status.Description || '',
                IsOpen: status.IsOpen ?? true,
                IsNoFurtherActionRequired: status.IsNoFurtherActionRequired ?? false,
                IsAllowedForTechnician: status.IsAllowedForTechnician ?? true,
            });
        } else {
            setFormData({
                ServiceRequestStatusName: '',
                ServiceRequestStatusSystemName: '',
                Sequence: 0,
                Description: '',
                IsOpen: true,
                IsNoFurtherActionRequired: false,
                IsAllowedForTechnician: true,
            });
        }
    }, [status, isOpen]);

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setIsSubmitting(true);
        try {
            const url = status
                ? `/api/masters/statuses/${status.ServiceRequestStatusID}`
                : `/api/masters/statuses`;

            const res = await fetch(url, {
                method: status ? 'PATCH' : 'POST',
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
        if (!status || !confirm('Are you sure you want to delete this status?')) return;

        setIsSubmitting(true);
        try {
            const res = await fetch(`/api/masters/statuses/${status.ServiceRequestStatusID}`, {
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
                            <ShieldCheck className="w-6 h-6 text-indigo-600" />
                        </div>
                        <div>
                            <h2 className="text-xl font-black text-gray-900 tracking-tight">
                                {status ? 'Update Status Protocol' : 'New Lifecycle State'}
                            </h2>
                            <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">Workflow Step Configuration</p>
                        </div>
                    </div>
                    <button onClick={onClose} className="p-2 hover:bg-gray-50 rounded-xl transition-colors text-gray-400">
                        <X className="w-6 h-6" />
                    </button>
                </div>

                <form onSubmit={handleSubmit} className="p-8 space-y-6">
                    <div className="grid grid-cols-2 gap-6">
                        <div className="col-span-1 space-y-2">
                            <label className="text-[10px] font-black text-gray-400 uppercase tracking-widest">DisplayName</label>
                            <input
                                type="text"
                                required
                                className="w-full bg-gray-50 border-none rounded-2xl py-4 px-6 text-sm font-bold focus:ring-2 focus:ring-indigo-100 outline-none"
                                placeholder="In Progress"
                                value={formData.ServiceRequestStatusName}
                                onChange={(e) => setFormData({ ...formData, ServiceRequestStatusName: e.target.value })}
                            />
                        </div>
                        <div className="col-span-1 space-y-2">
                            <label className="text-[10px] font-black text-gray-400 uppercase tracking-widest">System Code</label>
                            <input
                                type="text"
                                required
                                className="w-full bg-gray-50 border-none rounded-2xl py-4 px-6 text-sm font-bold focus:ring-2 focus:ring-indigo-100 outline-none"
                                placeholder="IN_PROGRESS"
                                value={formData.ServiceRequestStatusSystemName}
                                onChange={(e) => setFormData({ ...formData, ServiceRequestStatusSystemName: e.target.value })}
                            />
                        </div>
                    </div>

                    <div className="grid grid-cols-3 gap-6">
                        <div
                            onClick={() => setFormData({ ...formData, IsOpen: !formData.IsOpen })}
                            className={cn(
                                "p-4 rounded-2xl border-2 transition-all cursor-pointer flex flex-col items-center gap-2",
                                formData.IsOpen ? "bg-emerald-50 border-emerald-200 text-emerald-600" : "bg-gray-50 border-gray-100 text-gray-400"
                            )}
                        >
                            {formData.IsOpen ? <Unlock className="w-5 h-5" /> : <Lock className="w-5 h-5" />}
                            <span className="text-[9px] font-black uppercase tracking-widest">Open State</span>
                        </div>
                        <div
                            onClick={() => setFormData({ ...formData, IsNoFurtherActionRequired: !formData.IsNoFurtherActionRequired })}
                            className={cn(
                                "p-4 rounded-2xl border-2 transition-all cursor-pointer flex flex-col items-center gap-2",
                                formData.IsNoFurtherActionRequired ? "bg-amber-50 border-amber-200 text-amber-600" : "bg-gray-50 border-gray-100 text-gray-400"
                            )}
                        >
                            <ShieldCheck className="w-5 h-5" />
                            <span className="text-[9px] font-black uppercase tracking-widest">Final state</span>
                        </div>
                        <div
                            onClick={() => setFormData({ ...formData, IsAllowedForTechnician: !formData.IsAllowedForTechnician })}
                            className={cn(
                                "p-4 rounded-2xl border-2 transition-all cursor-pointer flex flex-col items-center gap-2",
                                formData.IsAllowedForTechnician ? "bg-indigo-50 border-indigo-200 text-indigo-600" : "bg-gray-50 border-gray-100 text-gray-400"
                            )}
                        >
                            <Zap className="w-5 h-5" />
                            <span className="text-[9px] font-black uppercase tracking-widest">Tech Allow</span>
                        </div>
                    </div>

                    <div className="space-y-2">
                        <label className="text-[10px] font-black text-gray-400 uppercase tracking-widest">Process Sequence</label>
                        <input
                            type="number"
                            className="w-full bg-gray-50 border-none rounded-2xl py-4 px-6 text-sm font-bold focus:ring-2 focus:ring-indigo-100 outline-none"
                            placeholder="Sorting order..."
                            value={formData.Sequence}
                            onChange={(e) => setFormData({ ...formData, Sequence: parseInt(e.target.value) })}
                        />
                    </div>

                    <div className="flex items-center justify-between pt-4">
                        {status ? (
                            <button
                                type="button"
                                onClick={handleDelete}
                                disabled={isSubmitting}
                                className="flex items-center gap-2 px-6 py-3 text-rose-500 hover:bg-rose-50 rounded-2xl text-sm font-bold transition-all active:scale-95"
                            >
                                <Trash2 className="w-4 h-4" />
                                Terminate State
                            </button>
                        ) : <div />}

                        <button
                            type="submit"
                            disabled={isSubmitting}
                            className="flex items-center gap-2 px-8 py-3 bg-indigo-600 text-white rounded-2xl text-sm font-black shadow-xl shadow-indigo-500/10 hover:bg-indigo-700 transition-all active:scale-95"
                        >
                            {isSubmitting ? <RefreshCw className="w-4 h-4 animate-spin" /> : <Save className="w-4 h-4" />}
                            {status ? 'Synchronize Protocol' : 'Initialize Lifecycle'}
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
}
