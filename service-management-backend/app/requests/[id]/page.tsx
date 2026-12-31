'use client';

import React, { useState, useEffect } from 'react';
import MainLayout from '@/components/layout/MainLayout';
import {
    ChevronLeft,
    Clock,
    User,
    Tag,
    Paperclip,
    Send,
    MessageSquare,
    CheckCircle2,
    AlertCircle,
    MoreVertical,
    FileText,
    History,
    RefreshCw
} from 'lucide-react';
import { cn } from '@/lib/utils';
import { useParams, useRouter } from 'next/navigation';
import { useUser } from '@/contexts/UserContext';

export default function RequestDetailsPage() {
    const { id } = useParams();
    const router = useRouter();
    const { role } = useUser();
    
    const [request, setRequest] = useState<any>(null);
    const [replies, setReplies] = useState<any[]>([]);
    const [statuses, setStatuses] = useState<any[]>([]);
    const [staffList, setStaffList] = useState<any[]>([]);
    
    const [isLoading, setIsLoading] = useState(true);
    const [replyText, setReplyText] = useState('');
    const [isSubmittingReply, setIsSubmittingReply] = useState(false);
    
    const [isUpdatingStatus, setIsUpdatingStatus] = useState(false);
    const [isUpdatingAssignee, setIsUpdatingAssignee] = useState(false);

    useEffect(() => {
        if (id) {
            fetchRequestDetails();
            fetchMasters();
        }
    }, [id]);

    const fetchMasters = async () => {
        try {
            const [statusRes, staffRes] = await Promise.all([
                fetch('/api/masters/statuses'),
                fetch('/api/masters/staff')
            ]);
            if (statusRes.ok) setStatuses(await statusRes.json());
            if (staffRes.ok) setStaffList(await staffRes.json());
        } catch (error) {
            console.error('Master Data Sync Error:', error);
        }
    };

    const handleStatusUpdate = async (newStatusId: number) => {
        setIsUpdatingStatus(true);
        try {
            const res = await fetch(`/api/requests/${id}`, {
                method: 'PATCH',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ ServiceRequestStatusID: newStatusId })
            });
            if (res.ok) fetchRequestDetails();
        } catch (error) {
            console.error(error);
        } finally {
            setIsUpdatingStatus(false);
        }
    };

    const handleAssigneeUpdate = async (newStaffId: number) => {
        setIsUpdatingAssignee(true);
        try {
            const res = await fetch(`/api/requests/${id}`, {
                method: 'PATCH',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ StaffID: newStaffId })
            });
            if (res.ok) fetchRequestDetails();
        } catch (error) {
            console.error(error);
        } finally {
            setIsUpdatingAssignee(false);
        }
    };

    const fetchRequestDetails = async () => {
        setIsLoading(true);
        try {
            const res = await fetch(`/api/requests/${id}`);
            if (!res.ok) throw new Error('Failed to fetch request');
            const data = await res.json();
            setRequest(data.request);
            setReplies(data.replies);
        } catch (error) {
            console.error(error);
        } finally {
            setIsLoading(false);
        }
    };

    const handleReply = async (e: React.FormEvent) => {
        e.preventDefault();
        if (!replyText.trim()) return;

        setIsSubmittingReply(true);
        try {
            const res = await fetch(`/api/requests/${id}/replies`, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ description: replyText, statusId: request.ServiceRequestStatusID })
            });

            if (res.ok) {
                setReplyText('');
                fetchRequestDetails();
            }
        } catch (error) {
            console.error(error);
        } finally {
            setIsSubmittingReply(false);
        }
    };

    if (isLoading) {
        return (
            <MainLayout>
                <div className="p-20 flex flex-col items-center justify-center gap-4">
                    <RefreshCw className="w-8 h-8 text-blue-600 animate-spin" />
                    <p className="text-sm font-bold text-gray-400 uppercase tracking-widest">Intercepting Ticket Data...</p>
                </div>
            </MainLayout>
        );
    }

    if (!request) return null;

    return (
        <MainLayout>
            <div className="flex items-center gap-4 mb-8">
                <button
                    onClick={() => router.back()}
                    className="p-2 bg-white border border-gray-100 rounded-xl text-gray-400 hover:text-gray-900 transition-all active:scale-95"
                >
                    <ChevronLeft className="w-5 h-5" />
                </button>
                <div>
                    <div className="flex items-center gap-3">
                        <span className="text-[10px] font-black text-blue-600 bg-blue-50 px-2 py-0.5 rounded tracking-widest">
                            {request.ServiceRequestNo}
                        </span>
                        <h1 className="text-2xl font-black text-gray-900 tracking-tight">{request.ServiceRequestTitle}</h1>
                    </div>
                    <p className="text-xs font-bold text-gray-400 mt-1 flex items-center gap-2">
                        <Clock className="w-3.5 h-3.5" />
                        Posted on {new Date(request.ServiceRequestDateTime).toLocaleString()}
                    </p>
                </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                {/* Main Content (History & Reply) */}
                <div className="lg:col-span-2 space-y-8">
                    {/* Original Description */}
                    <div className="bg-white p-8 rounded-[2.5rem] border border-gray-100 shadow-sm relative overflow-hidden">
                        <div className="absolute top-0 right-0 w-32 h-32 bg-gray-50 rounded-bl-[4rem] -mr-16 -mt-16" />
                        <div className="relative z-10">
                            <div className="flex items-center gap-3 mb-6">
                                <div className="w-10 h-10 rounded-2xl bg-gray-900 flex items-center justify-center text-white text-xs font-black">
                                    {request.sec_user?.UserName?.substring(0, 2).toUpperCase() || 'JD'}
                                </div>
                                <div>
                                    <p className="text-sm font-black text-gray-900">{request.sec_user?.UserName || 'System User'}</p>
                                    <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">Original Reporter</p>
                                </div>
                            </div>
                            <p className="text-gray-600 leading-relaxed font-medium">
                                {request.ServiceRequestDescription}
                            </p>

                            {request.AttachmentPath && (
                                <div className="mt-8 flex flex-wrap gap-4">
                                    {[request.AttachmentPath, request.AttachmentPath2, request.AttachmentPath3, request.AttachmentPath4, request.AttachmentPath5].filter(Boolean).map((path, i) => (
                                        <div key={i} className="flex items-center gap-3 p-3 bg-gray-50 border border-gray-100 rounded-2xl group hover:border-blue-200 transition-all cursor-pointer">
                                            <div className="w-10 h-10 bg-white rounded-xl flex items-center justify-center text-blue-600 shadow-sm group-hover:bg-blue-600 group-hover:text-white transition-colors">
                                                <FileText className="w-5 h-5" />
                                            </div>
                                            <div>
                                                <p className="text-[10px] font-black text-gray-900 line-clamp-1">{path.split('/').pop()}</p>
                                                <p className="text-[9px] font-bold text-gray-400 uppercase tracking-tighter">Document Attachment</p>
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            )}
                        </div>
                    </div>

                    {/* Timeline */}
                    <div className="space-y-6 relative pl-8 before:absolute before:left-[11px] before:top-2 before:bottom-2 before:w-0.5 before:bg-gray-100">
                        {replies.map((reply, i) => (
                            <div key={reply.ServiceRequestReplyID} className="relative group animate-in slide-in-from-bottom-2 duration-300">
                                <div className="absolute -left-[27px] top-4 w-4 h-4 rounded-full bg-white border-2 border-blue-600 z-10 group-hover:scale-125 transition-transform" />
                                <div className="bg-white p-6 rounded-3xl border border-gray-100 shadow-sm">
                                    <div className="flex items-center justify-between mb-4">
                                        <div className="flex items-center gap-3">
                                            <p className="text-sm font-black text-gray-900">{reply.sec_user?.UserName}</p>
                                            <span className="text-[9px] font-black text-white bg-blue-600 px-2 py-0.5 rounded uppercase tracking-widest">
                                                {reply.staff ? 'Technician' : 'Reply'}
                                            </span>
                                        </div>
                                        <p className="text-[10px] font-bold text-gray-400">
                                            {new Date(reply.ServiceRequestReplyDateTime).toLocaleString()}
                                        </p>
                                    </div>
                                    <p className="text-sm text-gray-600 leading-relaxed">
                                        {reply.ServiceRequestReplyDescription}
                                    </p>
                                </div>
                            </div>
                        ))}
                    </div>

                    {/* Reply Form */}
                    <form onSubmit={handleReply} className="bg-white p-8 rounded-[2.5rem] border border-blue-100 shadow-2xl shadow-blue-500/5">
                        <div className="flex items-center gap-3 mb-6">
                            <div className="w-10 h-10 bg-blue-50 rounded-2xl flex items-center justify-center text-blue-600">
                                <MessageSquare className="w-5 h-5" />
                            </div>
                            <h3 className="text-lg font-black text-gray-900 tracking-tight">Add a Response</h3>
                        </div>
                        <textarea
                            className="w-full bg-gray-50 border-none rounded-2xl py-4 px-6 text-sm font-bold focus:ring-2 focus:ring-blue-100 outline-none min-h-[120px] resize-none mb-6"
                            placeholder="Type your message here..."
                            value={replyText}
                            onChange={(e) => setReplyText(e.target.value)}
                        />
                        <div className="flex items-center justify-between">
                            <button type="button" className="p-3 bg-gray-50 rounded-xl text-gray-400 hover:text-blue-600 transition-all">
                                <Paperclip className="w-5 h-5" />
                            </button>
                            <button
                                type="submit"
                                disabled={isSubmittingReply || !replyText.trim()}
                                className="flex items-center gap-2 px-8 py-3 bg-blue-600 text-white rounded-2xl text-sm font-black shadow-xl shadow-blue-500/20 hover:bg-blue-700 transition-all active:scale-95 disabled:opacity-50"
                            >
                                {isSubmittingReply ? (
                                    <RefreshCw className="w-4 h-4 animate-spin" />
                                ) : (
                                    <>
                                        Send Message
                                        <Send className="w-4 h-4" />
                                    </>
                                )}
                            </button>
                        </div>
                    </form>
                </div>

                {/* Sidebar (Details) */}
                <div className="space-y-6">
                    <div className="bg-white p-6 rounded-3xl border border-gray-100 shadow-sm">
                        <h4 className="text-[10px] font-black text-gray-400 uppercase tracking-widest mb-4">Request Status</h4>
                        <div className="flex items-center gap-3 mb-6">
                            <div className={cn(
                                "p-3 rounded-2xl",
                                request.servicerequeststatus?.ServiceRequestStatusSystemName === 'Open' ? "bg-amber-50 text-amber-600" : "bg-emerald-50 text-emerald-600"
                            )}>
                                <Activity className="w-6 h-6" />
                            </div>
                            <div>
                                <p className="text-lg font-black text-gray-900">{request.servicerequeststatus?.ServiceRequestStatusName}</p>
                                <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">Active Lifecycle</p>
                            </div>
                        </div>

                        <div className="space-y-4 pt-6 border-t border-gray-50">
                            <div className="flex flex-col gap-2">
                                <span className="text-xs font-bold text-gray-400 flex items-center gap-2">
                                    <Tag className="w-3.5 h-3.5" />
                                    Priority Handle
                                </span>
                                <span className={cn(
                                    "text-[10px] font-black px-3 py-1.5 rounded-lg border w-fit uppercase tracking-widest",
                                    request.PriorityLevel === 'High' ? "bg-rose-50 text-rose-600 border-rose-100" : "bg-blue-50 text-blue-600 border-blue-100"
                                )}>
                                    {request.PriorityLevel} PRIORITY
                                </span>
                            </div>

                            {(role === 'hod' || role === 'technician') ? (
                                <div className="space-y-4 pt-4 border-t border-gray-50">
                                    <div className="space-y-2">
                                        <label className="text-[10px] font-black text-gray-400 uppercase tracking-widest">Update Lifecycle</label>
                                        <div className="relative">
                                            <select
                                                className="w-full bg-gray-50 border-none rounded-2xl py-3 px-4 text-xs font-bold focus:ring-2 focus:ring-blue-100 outline-none appearance-none disabled:opacity-50"
                                                value={request.ServiceRequestStatusID}
                                                disabled={isUpdatingStatus}
                                                onChange={(e) => handleStatusUpdate(parseInt(e.target.value))}
                                            >
                                                {statuses.map(s => (
                                                    <option key={s.ServiceRequestStatusID} value={s.ServiceRequestStatusID}>
                                                        {s.ServiceRequestStatusName}
                                                    </option>
                                                ))}
                                            </select>
                                            {isUpdatingStatus && <RefreshCw className="absolute right-3 top-3 w-3 h-3 text-blue-600 animate-spin" />}
                                        </div>
                                    </div>

                                    {role === 'hod' && (
                                        <div className="space-y-2">
                                            <label className="text-[10px] font-black text-gray-400 uppercase tracking-widest">Unit Assignee</label>
                                            <div className="relative">
                                                <select
                                                    className="w-full bg-gray-50 border-none rounded-2xl py-3 px-4 text-xs font-bold focus:ring-2 focus:ring-blue-100 outline-none appearance-none disabled:opacity-50"
                                                    value={request.StaffID || ''}
                                                    disabled={isUpdatingAssignee}
                                                    onChange={(e) => handleAssigneeUpdate(parseInt(e.target.value))}
                                                >
                                                    <option value="">Unassigned</option>
                                                    {staffList.map(s => (
                                                        <option key={s.StaffID} value={s.StaffID}>
                                                            {s.StaffName}
                                                        </option>
                                                    ))}
                                                </select>
                                                {isUpdatingAssignee && <RefreshCw className="absolute right-3 top-3 w-3 h-3 text-blue-600 animate-spin" />}
                                            </div>
                                        </div>
                                    )}
                                </div>
                            ) : (
                                <div className="flex justify-between items-center bg-gray-50 p-4 rounded-2xl mt-4">
                                    <span className="text-xs font-bold text-gray-400 flex items-center gap-2">
                                        <User className="w-3.5 h-3.5" />
                                        Technician
                                    </span>
                                    <span className="text-xs font-black text-gray-900">
                                        {request.staff?.StaffName || 'Establishing Link...'}
                                    </span>
                                </div>
                            )}
                        </div>
                    </div>

                    <div className="bg-gradient-to-br from-gray-900 to-gray-700 p-6 rounded-3xl text-white shadow-xl shadow-gray-200">
                        <div className="flex items-center gap-3 mb-6">
                            <div className="w-10 h-10 bg-white/10 rounded-xl flex items-center justify-center">
                                <History className="w-5 h-5" />
                            </div>
                            <h4 className="font-black tracking-tight">System Info</h4>
                        </div>
                        <div className="space-y-3">
                            <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">Category</p>
                            <p className="text-xs font-black">{request.servicerequesttype?.ServiceRequestTypeName}</p>

                            <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest mt-4">Department</p>
                            <p className="text-xs font-black">{request.servicerequesttype?.servicedept?.ServiceDeptName || 'Central Support'}</p>
                        </div>
                    </div>
                </div>
            </div>
        </MainLayout>
    );
}

function Activity(props: any) {
    return (
        <svg
            {...props}
            xmlns="http://www.w3.org/2000/svg"
            width="24"
            height="24"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
        >
            <path d="M22 12h-4l-3 9L9 3l-3 9H2" />
        </svg>
    )
}
