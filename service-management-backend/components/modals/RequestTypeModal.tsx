'use client';

import React, { useState, useEffect } from 'react';
import { X, Layers, Save, Trash2, RefreshCw, Info, Hash, Building2, Tag } from 'lucide-react';
import { cn } from '@/lib/utils';

interface RequestTypeModalProps {
    isOpen: boolean;
    onClose: () => void;
    onSuccess: () => void;
    requestType?: any; // If present, it's Edit mode
}

export default function RequestTypeModal({ isOpen, onClose, onSuccess, requestType }: RequestTypeModalProps) {
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [depts, setDepts] = useState<any[]>([]);
    const [serviceTypes, setServiceTypes] = useState<any[]>([]);
    const [formData, setFormData] = useState({
        ServiceRequestTypeName: '',
        Description: '',
        ServiceTypeID: 0,
        ServiceDeptID: 0,
        Sequence: 0,
    });

    useEffect(() => {
        if (isOpen) {
            fetchDependencies();
        }
    }, [isOpen]);

    useEffect(() => {
        if (requestType) {
            setFormData({
                ServiceRequestTypeName: requestType.ServiceRequestTypeName || '',
                Description: requestType.Description || '',
                ServiceTypeID: requestType.ServiceTypeID || 0,
                ServiceDeptID: requestType.ServiceDeptID || 0,
                Sequence: requestType.Sequence || 0,
            });
        } else {
            setFormData({
                ServiceRequestTypeName: '',
                Description: '',
                ServiceTypeID: 0,
                ServiceDeptID: 0,
                Sequence: 0,
            });
        }
    }, [requestType, isOpen]);

    const fetchDependencies = async () => {
        try {
            const [deptRes, typeRes] = await Promise.all([
                fetch('/api/masters/departments'),
                fetch('/api/masters/service-types')
            ]);
            if (deptRes.ok) setDepts(await deptRes.json());
            if (typeRes.ok) setServiceTypes(await typeRes.json());
        } catch (error) {
            console.error('Failed to fetch dependencies:', error);
        }
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setIsSubmitting(true);
        try {
            const url = requestType
                ? `/api/masters/request-types/${requestType.ServiceRequestTypeID}`
                : `/api/masters/request-types`;

            const res = await fetch(url, {
                method: requestType ? 'PATCH' : 'POST',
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
        if (!requestType || !confirm('Are you sure you want to delete this request type?')) return;

        setIsSubmitting(true);
        try {
            const res = await fetch(`/api/masters/request-types/${requestType.ServiceRequestTypeID}`, {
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
                        <div className="w-12 h-12 bg-emerald-50 rounded-2xl flex items-center justify-center">
                            <Layers className="w-6 h-6 text-emerald-600" />
                        </div>
                        <div>
                            <h2 className="text-xl font-black text-gray-900 tracking-tight">
                                {requestType ? 'Update Request Geometry' : 'Define New Request Type'}
                            </h2>
                            <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">Service Logic Configuration</p>
                        </div>
                    </div>
                    <button onClick={onClose} className="p-2 hover:bg-gray-50 rounded-xl transition-colors text-gray-400">
                        <X className="w-6 h-6" />
                    </button>
                </div>

                <form onSubmit={handleSubmit} className="p-8 space-y-6">
                    <div className="space-y-2">
                        <label className="text-[10px] font-black text-gray-400 uppercase tracking-widest">Request Type Identity</label>
                        <div className="relative">
                            <Tag className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                            <input
                                type="text"
                                required
                                className="w-full bg-gray-50 border-none rounded-2xl py-4 pl-12 pr-6 text-sm font-bold focus:ring-2 focus:ring-emerald-100 outline-none"
                                placeholder="e.g. Hardware Repair, Access Grant"
                                value={formData.ServiceRequestTypeName}
                                onChange={(e) => setFormData({ ...formData, ServiceRequestTypeName: e.target.value })}
                            />
                        </div>
                    </div>

                    <div className="grid grid-cols-2 gap-6">
                        <div className="space-y-2">
                            <label className="text-[10px] font-black text-gray-400 uppercase tracking-widest">Parent Category</label>
                            <div className="relative">
                                <Layers className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                                <select
                                    required
                                    className="w-full bg-gray-50 border-none rounded-2xl py-4 pl-12 pr-6 text-sm font-bold focus:ring-2 focus:ring-emerald-100 outline-none appearance-none cursor-pointer"
                                    value={formData.ServiceTypeID}
                                    onChange={(e) => setFormData({ ...formData, ServiceTypeID: parseInt(e.target.value) })}
                                >
                                    <option value={0}>Select Category...</option>
                                    {serviceTypes.map((t) => (
                                        <option key={t.ServiceTypeID} value={t.ServiceTypeID}>{t.ServiceTypeName}</option>
                                    ))}
                                </select>
                            </div>
                        </div>
                        <div className="space-y-2">
                            <label className="text-[10px] font-black text-gray-400 uppercase tracking-widest">Fulfillment Unit</label>
                            <div className="relative">
                                <Building2 className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                                <select
                                    required
                                    className="w-full bg-gray-50 border-none rounded-2xl py-4 pl-12 pr-6 text-sm font-bold focus:ring-2 focus:ring-emerald-100 outline-none appearance-none cursor-pointer"
                                    value={formData.ServiceDeptID}
                                    onChange={(e) => setFormData({ ...formData, ServiceDeptID: parseInt(e.target.value) })}
                                >
                                    <option value={0}>Select Dept...</option>
                                    {depts.map((d) => (
                                        <option key={d.ServiceDeptID} value={d.ServiceDeptID}>{d.ServiceDeptName}</option>
                                    ))}
                                </select>
                            </div>
                        </div>
                    </div>

                    <div className="space-y-2">
                        <label className="text-[10px] font-black text-gray-400 uppercase tracking-widest">Priority Weight (Sequence)</label>
                        <div className="relative">
                            <Hash className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                            <input
                                type="number"
                                className="w-full bg-gray-50 border-none rounded-2xl py-4 pl-12 pr-6 text-sm font-bold focus:ring-2 focus:ring-emerald-100 outline-none"
                                placeholder="Sorting order..."
                                value={formData.Sequence}
                                onChange={(e) => setFormData({ ...formData, Sequence: parseInt(e.target.value) })}
                            />
                        </div>
                    </div>

                    <div className="space-y-2">
                        <label className="text-[10px] font-black text-gray-400 uppercase tracking-widest">Procedural Description</label>
                        <textarea
                            className="w-full bg-gray-50 border-none rounded-2xl py-4 px-6 text-sm font-bold focus:ring-2 focus:ring-emerald-100 outline-none min-h-[100px] resize-none"
                            placeholder="Detail the scope of this request type..."
                            value={formData.Description}
                            onChange={(e) => setFormData({ ...formData, Description: e.target.value })}
                        />
                    </div>

                    <div className="flex items-center justify-between pt-4">
                        {requestType ? (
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
                            className="flex items-center gap-2 px-8 py-3 bg-emerald-600 text-white rounded-2xl text-sm font-black shadow-xl shadow-emerald-500/10 hover:bg-emerald-700 transition-all active:scale-95"
                        >
                            {isSubmitting ? <RefreshCw className="w-4 h-4 animate-spin" /> : <Save className="w-4 h-4" />}
                            {requestType ? 'Sync Geometry' : 'Initiate Protocol'}
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
}
