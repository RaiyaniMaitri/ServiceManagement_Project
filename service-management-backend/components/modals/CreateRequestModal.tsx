'use client';

import React, { useState, useEffect } from 'react';
import {
    X,
    ChevronRight,
    ChevronLeft,
    CheckCircle2,
    Paperclip,
    Send,
    Building2,
    Tag,
    AlertTriangle,
    RefreshCw,
    FileText
} from 'lucide-react';
import { cn } from '@/lib/utils';
import { useRouter } from 'next/navigation';

interface CreateRequestModalProps {
    isOpen: boolean;
    onClose: () => void;
}

interface MasterData {
    id: number;
    name: string;
}

export default function CreateRequestModal({ isOpen, onClose }: CreateRequestModalProps) {
    const router = useRouter();
    const [step, setStep] = useState(1);
    const [isSubmitting, setIsSubmitting] = useState(false);

    // Form State
    const [formData, setFormData] = useState({
        title: '',
        description: '',
        deptId: '',
        requestTypeId: '',
        priority: 'Medium'
    });

    // Masters State
    const [departments, setDepartments] = useState<any[]>([]);
    const [requestTypes, setRequestTypes] = useState<any[]>([]);
    const [isLoadingMasters, setIsLoadingMasters] = useState(false);
    const [attachments, setAttachments] = useState<File[]>([]);

    useEffect(() => {
        if (isOpen) {
            fetchMasters();
        }
    }, [isOpen]);

    const fetchMasters = async () => {
        setIsLoadingMasters(true);
        try {
            const [deptsRes, typesRes] = await Promise.all([
                fetch('/api/masters/departments'),
                fetch('/api/masters/request-types')
            ]);

            const depts = await deptsRes.json();
            const types = await typesRes.json();

            setDepartments(depts);
            setRequestTypes(types);
        } catch (error) {
            console.error('Error fetching data:', error);
        } finally {
            setIsLoadingMasters(false);
        }
    };

    const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        if (e.target.files) {
            const files = Array.from(e.target.files);
            setAttachments(prev => [...prev, ...files].slice(0, 5)); // Max 5 attachments
        }
    };

    const removeAttachment = (index: number) => {
        setAttachments(prev => prev.filter((_, i) => i !== index));
    };

    const handleSubmit = async () => {
        setIsSubmitting(true);
        try {
            const res = await fetch('/api/requests', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                    ...formData,
                    attachments: attachments.map(f => f.name) // Simulating upload for now
                })
            });

            if (res.ok) {
                const data = await res.json();
                onClose();
                router.push(`/requests/${data.ServiceRequestID}`);
                // Reset form
                setStep(1);
                setFormData({ title: '', description: '', deptId: '', requestTypeId: '', priority: 'Medium' });
                setAttachments([]);
            }
        } catch (error) {
            console.error('Submission failed:', error);
        } finally {
            setIsSubmitting(false);
        }
    };

    if (!isOpen) return null;

    const nextStep = () => setStep(s => s + 1);
    const prevStep = () => setStep(s => s - 1);

    const priorities = [
        { label: 'Low', color: 'bg-emerald-50 text-emerald-600 border-emerald-100' },
        { label: 'Medium', color: 'bg-amber-50 text-amber-600 border-amber-100' },
        { label: 'High', color: 'bg-rose-50 text-rose-600 border-rose-100' },
    ];

    const filteredRequestTypes = requestTypes.filter(t => t.ServiceDeptID === parseInt(formData.deptId));

    return (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
            <div className="absolute inset-0 bg-gray-900/60 backdrop-blur-sm animate-in fade-in duration-300" onClick={onClose} />

            <div className="relative w-full max-w-2xl bg-white rounded-[2.5rem] shadow-2xl overflow-hidden animate-in zoom-in-95 fade-in duration-300">
                {/* Header */}
                <div className="p-8 border-b border-gray-50 flex items-center justify-between bg-white relative z-10">
                    <div>
                        <h2 className="text-2xl font-black text-gray-900 tracking-tight">Post Service Ticket</h2>
                        <div className="flex items-center gap-2 mt-1">
                            {[1, 2, 3].map(i => (
                                <div key={i} className={cn(
                                    "h-1.5 rounded-full transition-all duration-500",
                                    step === i ? "w-8 bg-blue-600" : i < step ? "w-4 bg-emerald-500" : "w-4 bg-gray-100"
                                )} />
                            ))}
                            <span className="ml-2 text-[10px] font-black text-gray-400 uppercase tracking-widest">
                                {step === 1 ? 'Information' : step === 2 ? 'Categorization' : 'Final Review'}
                            </span>
                        </div>
                    </div>
                    <button onClick={onClose} className="p-2 hover:bg-gray-50 rounded-xl transition-colors text-gray-400">
                        <X className="w-6 h-6" />
                    </button>
                </div>

                {/* Content */}
                <div className="p-8 min-h-[450px] overflow-y-auto max-h-[70vh]">
                    {step === 1 && (
                        <div className="space-y-6 animate-in slide-in-from-right-4 duration-300">
                            <div className="space-y-2">
                                <label className="text-[10px] font-black text-gray-400 uppercase tracking-[0.2em]">Ticket Subject</label>
                                <input
                                    type="text"
                                    placeholder="Briefly describe what you need help with..."
                                    className="w-full bg-gray-50 border-none rounded-2xl py-4 px-6 text-sm font-bold focus:ring-2 focus:ring-blue-100 outline-none"
                                    value={formData.title}
                                    onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                                />
                            </div>
                            <div className="space-y-2">
                                <label className="text-[10px] font-black text-gray-400 uppercase tracking-[0.2em]">Detailed Context</label>
                                <textarea
                                    placeholder="Provide as much detail as possible to help us solve it faster..."
                                    className="w-full bg-gray-50 border-none rounded-2xl py-4 px-6 text-sm font-bold focus:ring-2 focus:ring-blue-100 outline-none min-h-[150px] resize-none"
                                    value={formData.description}
                                    onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                                />
                            </div>

                            <div className="space-y-2">
                                <label className="text-[10px] font-black text-gray-400 uppercase tracking-[0.2em]">Evidence / Screenshots</label>
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                    <label className="flex flex-col items-center justify-center p-6 border-2 border-dashed border-gray-200 rounded-2xl cursor-pointer hover:bg-gray-50 hover:border-blue-300 transition-all group">
                                        <Paperclip className="w-6 h-6 text-gray-400 group-hover:text-blue-600 mb-2" />
                                        <span className="text-xs font-bold text-gray-500 group-hover:text-blue-900 truncate px-2">
                                            {attachments.length === 5 ? 'Max reached' : 'Click to attach files'}
                                        </span>
                                        <input type="file" multiple className="hidden" onChange={handleFileChange} disabled={attachments.length >= 5} />
                                    </label>
                                    <div className="space-y-2">
                                        {attachments.map((file, i) => (
                                            <div key={i} className="flex items-center justify-between p-3 bg-blue-50 rounded-xl border border-blue-100">
                                                <div className="flex items-center gap-2 overflow-hidden">
                                                    <FileText className="w-4 h-4 text-blue-600 shrink-0" />
                                                    <span className="text-[10px] font-black text-blue-900 truncate">{file.name}</span>
                                                </div>
                                                <button onClick={() => removeAttachment(i)} className="text-blue-400 hover:text-rose-500">
                                                    <X className="w-3.5 h-3.5" />
                                                </button>
                                            </div>
                                        ))}
                                    </div>
                                </div>
                            </div>
                        </div>
                    )}

                    {step === 2 && (
                        <div className="space-y-8 animate-in slide-in-from-right-4 duration-300">
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                <div className="space-y-2">
                                    <label className="text-[10px] font-black text-gray-400 uppercase tracking-widest flex items-center gap-2">
                                        <Building2 className="w-3 h-3 text-blue-600" />
                                        Destination Dept
                                    </label>
                                    <select
                                        className="w-full bg-gray-50 border-none rounded-2xl py-4 px-6 text-sm font-bold focus:ring-2 focus:ring-blue-100 outline-none"
                                        value={formData.deptId}
                                        onChange={(e) => setFormData({ ...formData, deptId: e.target.value, requestTypeId: '' })}
                                    >
                                        <option value="">Select Department</option>
                                        {departments.map(d => (
                                            <option key={d.ServiceDeptID} value={d.ServiceDeptID}>
                                                {d.ServiceDeptName}
                                            </option>
                                        ))}
                                    </select>
                                </div>
                                <div className="space-y-2">
                                    <label className="text-[10px] font-black text-gray-400 uppercase tracking-widest flex items-center gap-2">
                                        <Tag className="w-3 h-3 text-indigo-600" />
                                        Request Category
                                    </label>
                                    <select
                                        className="w-full bg-gray-50 border-none rounded-2xl py-4 px-6 text-sm font-bold focus:ring-2 focus:ring-blue-100 outline-none disabled:opacity-50"
                                        value={formData.requestTypeId}
                                        disabled={!formData.deptId}
                                        onChange={(e) => setFormData({ ...formData, requestTypeId: e.target.value })}
                                    >
                                        <option value="">Select Category</option>
                                        {filteredRequestTypes.map(t => (
                                            <option key={t.ServiceRequestTypeID} value={t.ServiceRequestTypeID}>
                                                {t.ServiceRequestTypeName}
                                            </option>
                                        ))}
                                    </select>
                                </div>
                            </div>

                            <div className="space-y-4">
                                <label className="text-[10px] font-black text-gray-400 uppercase tracking-widest">SLA Priority</label>
                                <div className="grid grid-cols-3 gap-4">
                                    {priorities.map(p => (
                                        <button
                                            key={p.label}
                                            onClick={() => setFormData({ ...formData, priority: p.label })}
                                            className={cn(
                                                "py-4 rounded-2xl text-[10px] font-black uppercase tracking-[0.2em] border transition-all",
                                                formData.priority === p.label
                                                    ? `${p.color} ring-2 ring-offset-2 ring-blue-500`
                                                    : "bg-gray-50 text-gray-400 border-transparent hover:bg-gray-100"
                                            )}
                                        >
                                            {p.label}
                                        </button>
                                    ))}
                                </div>
                            </div>
                        </div>
                    )}

                    {step === 3 && (
                        <div className="space-y-8 animate-in slide-in-from-right-4 duration-300">
                            <div className="p-8 bg-gradient-to-br from-blue-600 to-indigo-700 rounded-[2rem] text-white shadow-xl shadow-blue-500/20">
                                <div className="flex items-center gap-4 mb-6">
                                    <div className="w-12 h-12 bg-white/20 backdrop-blur-md rounded-2xl flex items-center justify-center">
                                        <CheckCircle2 className="w-7 h-7" />
                                    </div>
                                    <div>
                                        <h4 className="font-black text-xl">Verification</h4>
                                        <p className="text-xs text-blue-100 font-bold opacity-80 uppercase tracking-widest">System Routing Confirmed</p>
                                    </div>
                                </div>
                                <div className="space-y-4 pt-6 border-t border-white/10">
                                    <div className="flex justify-between items-center text-sm">
                                        <span className="text-blue-100 opacity-60 font-bold">Subject:</span>
                                        <span className="font-black">{formData.title || 'Untitled'}</span>
                                    </div>
                                    <div className="flex justify-between items-center text-sm">
                                        <span className="text-blue-100 opacity-60 font-bold">Priority Handle:</span>
                                        <span className="font-black uppercase tracking-tighter bg-white/10 px-2 py-0.5 rounded">{formData.priority}</span>
                                    </div>
                                    <div className="flex justify-between items-center text-sm">
                                        <span className="text-blue-100 opacity-60 font-bold">Destination:</span>
                                        <span className="font-black">{departments.find(d => d.ServiceDeptID === parseInt(formData.deptId))?.ServiceDeptName || '--'}</span>
                                    </div>
                                </div>
                            </div>

                            <div className="flex items-start gap-4 p-5 bg-amber-50 rounded-2xl border border-amber-100">
                                <AlertTriangle className="w-6 h-6 text-amber-500 shrink-0" />
                                <div>
                                    <p className="text-xs font-black text-amber-900 uppercase tracking-tight mb-1">Electronic Disclosure</p>
                                    <p className="text-[10px] font-bold text-amber-700 leading-relaxed">
                                        By submitting this request, you agree that your campus identity and device metadata will be shared with the IT and Logistics department for fulfillment purposes.
                                    </p>
                                </div>
                            </div>
                        </div>
                    )}
                </div>

                {/* Footer */}
                <div className="p-8 bg-gray-50 border-t border-gray-100 flex items-center justify-between">
                    <button
                        onClick={step === 1 ? onClose : prevStep}
                        className="flex items-center gap-2 px-6 py-3 text-sm font-bold text-gray-500 hover:text-gray-900 transition-all active:scale-95 disabled:opacity-50"
                        disabled={isSubmitting}
                    >
                        {step === 1 ? 'Discard' : (
                            <>
                                <ChevronLeft className="w-4 h-4" />
                                Back
                            </>
                        )}
                    </button>

                    <button
                        onClick={step === 3 ? handleSubmit : nextStep}
                        disabled={isSubmitting || (step === 1 && !formData.title) || (step === 2 && (!formData.deptId || !formData.requestTypeId))}
                        className="flex items-center gap-3 px-8 py-3 bg-blue-600 text-white rounded-2xl text-sm font-black shadow-xl shadow-blue-500/10 hover:bg-blue-700 transition-all active:scale-95 disabled:opacity-50"
                    >
                        {isSubmitting ? (
                            <>
                                <RefreshCw className="w-4 h-4 animate-spin" />
                                Deploying...
                            </>
                        ) : step === 3 ? (
                            <>
                                Broadcast Ticket
                                <Send className="w-4 h-4" />
                            </>
                        ) : (
                            <>
                                Next Step
                                <ChevronRight className="w-4 h-4" />
                            </>
                        )}
                    </button>
                </div>
            </div>
        </div>
    );
}
