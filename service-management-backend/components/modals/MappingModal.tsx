'use client';

import React, { useState, useEffect } from 'react';
import { X, Link2, Save, Trash2, RefreshCw, UserCheck, Calendar, AlignLeft, Layers } from 'lucide-react';
import { cn } from '@/lib/utils';

interface MappingModalProps {
    isOpen: boolean;
    onClose: () => void;
    onSuccess: () => void;
    mapping?: any; // If present, it's Edit mode
}

export default function MappingModal({ isOpen, onClose, onSuccess, mapping }: MappingModalProps) {
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [requestTypes, setRequestTypes] = useState<any[]>([]);
    const [staff, setStaff] = useState<any[]>([]);
    const [formData, setFormData] = useState({
        ServiceRequestTypeID: 0,
        StaffID: 0,
        FromDate: new Date().toISOString().split('T')[0],
        ToDate: '',
        Description: '',
    });

    useEffect(() => {
        if (isOpen) {
            fetchDependencies();
        }
    }, [isOpen]);

    useEffect(() => {
        if (mapping) {
            setFormData({
                ServiceRequestTypeID: mapping.ServiceRequestTypeID || 0,
                StaffID: mapping.StaffID || 0,
                FromDate: mapping.FromDate ? mapping.FromDate.split('T')[0] : new Date().toISOString().split('T')[0],
                ToDate: mapping.ToDate ? mapping.ToDate.split('T')[0] : '',
                Description: mapping.Description || '',
            });
        } else {
            setFormData({
                ServiceRequestTypeID: 0,
                StaffID: 0,
                FromDate: new Date().toISOString().split('T')[0],
                ToDate: '',
                Description: '',
            });
        }
    }, [mapping, isOpen]);

    const fetchDependencies = async () => {
        try {
            const [typeRes, staffRes] = await Promise.all([
                fetch('/api/masters/request-types'),
                fetch('/api/masters/staff')
            ]);
            if (typeRes.ok) setRequestTypes(await typeRes.json());
            if (staffRes.ok) setStaff(await staffRes.json());
        } catch (error) {
            console.error('Failed to fetch dependencies:', error);
        }
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setIsSubmitting(true);
        try {
            const url = mapping
                ? `/api/masters/mapping/${mapping.ServiceRequestTypeWisePersonID}`
                : `/api/masters/mapping`;

            const res = await fetch(url, {
                method: mapping ? 'PATCH' : 'POST',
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
        if (!mapping || !confirm('Are you sure you want to decouple this personnel mapping?')) return;

        setIsSubmitting(true);
        try {
            const res = await fetch(`/api/masters/mapping/${mapping.ServiceRequestTypeWisePersonID}`, {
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
                        <div className="w-12 h-12 bg-orange-50 rounded-2xl flex items-center justify-center">
                            <Link2 className="w-6 h-6 text-orange-600" />
                        </div>
                        <div>
                            <h2 className="text-xl font-black text-gray-900 tracking-tight">
                                {mapping ? 'Recalibrate Mapping' : 'Forge Logic Link'}
                            </h2>
                            <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">Personnel Assignment Protocol</p>
                        </div>
                    </div>
                    <button onClick={onClose} className="p-2 hover:bg-gray-50 rounded-xl transition-colors text-gray-400">
                        <X className="w-6 h-6" />
                    </button>
                </div>

                <form onSubmit={handleSubmit} className="p-8 space-y-6">
                    <div className="space-y-2">
                        <label className="text-[10px] font-black text-gray-400 uppercase tracking-widest">Service Logic Node</label>
                        <div className="relative">
                            <Layers className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                            <select
                                required
                                className="w-full bg-gray-50 border-none rounded-2xl py-4 pl-12 pr-6 text-sm font-bold focus:ring-2 focus:ring-orange-100 outline-none appearance-none cursor-pointer"
                                value={formData.ServiceRequestTypeID}
                                onChange={(e) => setFormData({ ...formData, ServiceRequestTypeID: parseInt(e.target.value) })}
                            >
                                <option value={0}>Assign Logic...</option>
                                {requestTypes.map((t) => (
                                    <option key={t.ServiceRequestTypeID} value={t.ServiceRequestTypeID}>{t.ServiceRequestTypeName}</option>
                                ))}
                            </select>
                        </div>
                    </div>

                    <div className="space-y-2">
                        <label className="text-[10px] font-black text-gray-400 uppercase tracking-widest">Technician / Operator</label>
                        <div className="relative">
                            <UserCheck className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                            <select
                                required
                                className="w-full bg-gray-50 border-none rounded-2xl py-4 pl-12 pr-6 text-sm font-bold focus:ring-2 focus:ring-orange-100 outline-none appearance-none cursor-pointer"
                                value={formData.StaffID}
                                onChange={(e) => setFormData({ ...formData, StaffID: parseInt(e.target.value) })}
                            >
                                <option value={0}>Select Operative...</option>
                                {staff.map((s) => (
                                    <option key={s.StaffID} value={s.StaffID}>{s.StaffName}</option>
                                ))}
                            </select>
                        </div>
                    </div>

                    <div className="grid grid-cols-2 gap-6">
                        <div className="space-y-2">
                            <label className="text-[10px] font-black text-gray-400 uppercase tracking-widest">Activation Date</label>
                            <div className="relative">
                                <Calendar className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                                <input
                                    type="date"
                                    required
                                    className="w-full bg-gray-50 border-none rounded-2xl py-4 pl-12 pr-6 text-sm font-bold focus:ring-2 focus:ring-orange-100 outline-none"
                                    value={formData.FromDate}
                                    onChange={(e) => setFormData({ ...formData, FromDate: e.target.value })}
                                />
                            </div>
                        </div>
                        <div className="space-y-2">
                            <label className="text-[10px] font-black text-gray-400 uppercase tracking-widest">Expiration Date (Optional)</label>
                            <div className="relative">
                                <Calendar className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                                <input
                                    type="date"
                                    className="w-full bg-gray-50 border-none rounded-2xl py-4 pl-12 pr-6 text-sm font-bold focus:ring-2 focus:ring-orange-100 outline-none"
                                    value={formData.ToDate}
                                    onChange={(e) => setFormData({ ...formData, ToDate: e.target.value })}
                                />
                            </div>
                        </div>
                    </div>

                    <div className="space-y-2">
                        <label className="text-[10px] font-black text-gray-400 uppercase tracking-widest">Mapping Rationale</label>
                        <textarea
                            className="w-full bg-gray-50 border-none rounded-2xl py-4 px-6 text-sm font-bold focus:ring-2 focus:ring-orange-100 outline-none min-h-[100px] resize-none"
                            placeholder="Specify responsibilities or shift details..."
                            value={formData.Description}
                            onChange={(e) => setFormData({ ...formData, Description: e.target.value })}
                        />
                    </div>

                    <div className="flex items-center justify-between pt-4">
                        {mapping ? (
                            <button
                                type="button"
                                onClick={handleDelete}
                                disabled={isSubmitting}
                                className="flex items-center gap-2 px-6 py-3 text-rose-500 hover:bg-rose-50 rounded-2xl text-sm font-bold transition-all active:scale-95"
                            >
                                <Trash2 className="w-4 h-4" />
                                Decouple
                            </button>
                        ) : <div />}

                        <button
                            type="submit"
                            disabled={isSubmitting}
                            className="flex items-center gap-2 px-8 py-3 bg-orange-600 text-white rounded-2xl text-sm font-black shadow-xl shadow-orange-500/10 hover:bg-orange-700 transition-all active:scale-95"
                        >
                            {isSubmitting ? <RefreshCw className="w-4 h-4 animate-spin" /> : <Save className="w-4 h-4" />}
                            {mapping ? 'Sync Link' : 'Forge Connection'}
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
}
