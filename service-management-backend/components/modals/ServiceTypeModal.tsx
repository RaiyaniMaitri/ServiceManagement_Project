'use client';

import React, { useState, useEffect } from 'react';
import { X, Tag, Save, Trash2, RefreshCw, Users, GraduationCap } from 'lucide-react';
import { cn } from '@/lib/utils';

interface ServiceTypeModalProps {
    isOpen: boolean;
    onClose: () => void;
    onSuccess: () => void;
    serviceType?: any; // If present, it's Edit mode
}

export default function ServiceTypeModal({ isOpen, onClose, onSuccess, serviceType }: ServiceTypeModalProps) {
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [formData, setFormData] = useState({
        ServiceTypeName: '',
        Description: '',
        Sequence: '',
        IsForStaff: false,
        IsForStudent: false,
    });

    useEffect(() => {
        if (serviceType) {
            setFormData({
                ServiceTypeName: serviceType.ServiceTypeName || '',
                Description: serviceType.Description || '',
                Sequence: serviceType.Sequence?.toString() || '',
                IsForStaff: serviceType.IsForStaff === "Yes" || serviceType.IsForStaff === true,
                IsForStudent: serviceType.IsForStudent === "Yes" || serviceType.IsForStudent === true,
            });
        } else {
            setFormData({
                ServiceTypeName: '',
                Description: '',
                Sequence: '',
                IsForStaff: true,
                IsForStudent: true,
            });
        }
    }, [serviceType, isOpen]);

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setIsSubmitting(true);
        try {
            const url = serviceType
                ? `/api/masters/service-types/${serviceType.ServiceTypeID}`
                : `/api/masters/service-types`;

            const res = await fetch(url, {
                method: serviceType ? 'PATCH' : 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                    ...formData,
                    Sequence: formData.Sequence ? parseFloat(formData.Sequence) : null,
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
        if (!serviceType || !confirm('Are you sure you want to delete this service category?')) return;

        setIsSubmitting(true);
        try {
            const res = await fetch(`/api/masters/service-types/${serviceType.ServiceTypeID}`, {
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
                        <div className="w-12 h-12 bg-emerald-50 rounded-2xl flex items-center justify-center">
                            <Tag className="w-6 h-6 text-emerald-600" />
                        </div>
                        <div>
                            <h2 className="text-xl font-black text-gray-900 tracking-tight">
                                {serviceType ? 'Calibrate Category' : 'New Service Category'}
                            </h2>
                            <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">Protocol Classification</p>
                        </div>
                    </div>
                    <button onClick={onClose} className="p-2 hover:bg-gray-50 rounded-xl transition-colors text-gray-400">
                        <X className="w-6 h-6" />
                    </button>
                </div>

                <form onSubmit={handleSubmit} className="p-8 space-y-6">
                    <div className="grid grid-cols-2 gap-6">
                        <div className="space-y-2 col-span-2">
                            <label className="text-[10px] font-black text-gray-400 uppercase tracking-widest">Category Name</label>
                            <input
                                type="text"
                                required
                                className="w-full bg-gray-50 border-none rounded-2xl py-4 px-6 text-sm font-bold focus:ring-2 focus:ring-emerald-100 outline-none"
                                placeholder="e.g. Technical, Administrative"
                                value={formData.ServiceTypeName}
                                onChange={(e) => setFormData({ ...formData, ServiceTypeName: e.target.value })}
                            />
                        </div>

                        <div className="space-y-2">
                            <label className="text-[10px] font-black text-gray-400 uppercase tracking-widest">Execution Sequence</label>
                            <input
                                type="number"
                                step="0.1"
                                className="w-full bg-gray-50 border-none rounded-2xl py-4 px-6 text-sm font-bold focus:ring-2 focus:ring-emerald-100 outline-none"
                                placeholder="1.0"
                                value={formData.Sequence}
                                onChange={(e) => setFormData({ ...formData, Sequence: e.target.value })}
                            />
                        </div>
                    </div>

                    <div className="space-y-2">
                        <label className="text-[10px] font-black text-gray-400 uppercase tracking-widest">Strategic Description</label>
                        <textarea
                            className="w-full bg-gray-50 border-none rounded-2xl py-4 px-6 text-sm font-bold focus:ring-2 focus:ring-emerald-100 outline-none min-h-[100px] resize-none"
                            placeholder="Define the scope of this service category..."
                            value={formData.Description}
                            onChange={(e) => setFormData({ ...formData, Description: e.target.value })}
                        />
                    </div>

                    <div className="grid grid-cols-2 gap-4">
                        <button
                            type="button"
                            onClick={() => setFormData({ ...formData, IsForStaff: !formData.IsForStaff })}
                            className={cn(
                                "flex items-center justify-center gap-3 p-4 rounded-2xl border-2 transition-all duration-300",
                                formData.IsForStaff 
                                    ? "bg-emerald-50 border-emerald-200 text-emerald-700" 
                                    : "bg-white border-gray-100 text-gray-400 grayscale"
                            )}
                        >
                            <Users className="w-5 h-5" />
                            <span className="text-[10px] font-black uppercase tracking-widest">Staff Unit</span>
                        </button>
                        <button
                            type="button"
                            onClick={() => setFormData({ ...formData, IsForStudent: !formData.IsForStudent })}
                            className={cn(
                                "flex items-center justify-center gap-3 p-4 rounded-2xl border-2 transition-all duration-300",
                                formData.IsForStudent 
                                    ? "bg-blue-50 border-blue-200 text-blue-700" 
                                    : "bg-white border-gray-100 text-gray-400 grayscale"
                            )}
                        >
                            <GraduationCap className="w-5 h-5" />
                            <span className="text-[10px] font-black uppercase tracking-widest">Student Core</span>
                        </button>
                    </div>

                    <div className="flex items-center justify-between pt-4">
                        {serviceType ? (
                            <button
                                type="button"
                                onClick={handleDelete}
                                disabled={isSubmitting}
                                className="flex items-center gap-2 px-6 py-3 text-rose-500 hover:bg-rose-50 rounded-2xl text-sm font-bold transition-all active:scale-95"
                            >
                                <Trash2 className="w-4 h-4" />
                                Decommission
                            </button>
                        ) : <div />}

                        <button
                            type="submit"
                            disabled={isSubmitting}
                            className="flex items-center gap-2 px-8 py-3 bg-gray-900 text-white rounded-2xl text-sm font-black shadow-xl shadow-black/10 hover:bg-black transition-all active:scale-95 ml-auto"
                        >
                            {isSubmitting ? <RefreshCw className="w-4 h-4 animate-spin" /> : <Save className="w-4 h-4" />}
                            {serviceType ? 'Commit Matrix' : 'Initialize Protocol'}
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
}
