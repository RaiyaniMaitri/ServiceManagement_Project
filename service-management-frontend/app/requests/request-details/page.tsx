// app/requests/request-details/page.tsx
'use client';
import { useState, useEffect } from 'react';
import { useSearchParams, useRouter } from 'next/navigation';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import {
  ArrowLeft, Paperclip, Send, User, Clock, CheckCircle2,
  Loader2, UserCheck, Tag, Building2, AlertCircle, Download,
} from 'lucide-react';
import Link from 'next/link';
import toast from 'react-hot-toast';
import StatusBadge from '@/components/StatusBadge';
import FileUpload from '@/components/FileUpload';
import { SelectInput } from '@/components/SelectInput';
import Loader from '@/components/Loader';
import { useFetch } from '@/hooks/useFetch';
import { useAuth } from '@/hooks/useAuth';
import { serviceRequestService } from '@/services/serviceRequestService';
import { statusService } from '@/services/masterService';
import { formatDate, getErrorMessage, cn } from '@/lib/utils';
import { PRIORITY_LABELS, PRIORITY_COLORS } from '@/types/service';
import { ServiceRequest, ServiceRequestReply } from '@/types/request';
import api from '@/services/api';

const replySchema = z.object({
  Message: z.string().min(1, 'Message is required'),
  StatusID: z.coerce.number().optional(),
});
type ReplyFormData = z.infer<typeof replySchema>;

function TimelineReply({ reply, isCurrentUser }: { reply: ServiceRequestReply; isCurrentUser: boolean }) {
  const roleColors: Record<string, string> = {
    technician: 'bg-blue-100 text-blue-700',
    hod: 'bg-purple-100 text-purple-700',
    requestor: 'bg-slate-100 text-slate-700',
  };
  return (
    <div className={cn('flex gap-3', isCurrentUser && 'flex-row-reverse')}>
      {/* Avatar */}
      <div className={cn('w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0 text-xs font-bold',
        roleColors[reply.UserRole ?? 'requestor'] ?? 'bg-slate-100 text-slate-600')}>
        {(reply.UserName ?? 'U').charAt(0).toUpperCase()}
      </div>
      {/* Bubble */}
      <div className={cn('max-w-[75%] space-y-1', isCurrentUser && 'items-end flex flex-col')}>
        <div className={cn('rounded-2xl px-4 py-3 shadow-sm text-sm',
          isCurrentUser
            ? 'bg-brand-600 text-white rounded-tr-sm'
            : 'bg-white border border-slate-100 text-slate-800 rounded-tl-sm')}>
          <p className="whitespace-pre-wrap">{reply.Message}</p>
          {reply.Attachments && reply.Attachments.length > 0 && (
            <div className="mt-2 space-y-1 pt-2 border-t border-white/20">
              {reply.Attachments.map(att => (
                <a key={att.AttachmentID} href={att.FilePath} target="_blank" rel="noopener noreferrer"
                  className={cn('flex items-center gap-1.5 text-xs underline',
                    isCurrentUser ? 'text-white/80 hover:text-white' : 'text-brand-600 hover:text-brand-800')}>
                  <Paperclip className="w-3 h-3" />
                  {att.FileName}
                </a>
              ))}
            </div>
          )}
        </div>
        <div className={cn('flex items-center gap-1.5 px-1', isCurrentUser && 'flex-row-reverse')}>
          <span className="text-xs text-slate-400">{reply.UserName}</span>
          <span className="text-xs text-slate-300">·</span>
          <span className="text-xs text-slate-400">{formatDate(reply.CreatedAt, 'MMM dd, yyyy HH:mm')}</span>
          {reply.StatusName && (
            <>
              <span className="text-xs text-slate-300">·</span>
              <StatusBadge label={reply.StatusName} />
            </>
          )}
        </div>
      </div>
    </div>
  );
}

export default function RequestDetailsPage() {
  const searchParams = useSearchParams();
  const router = useRouter();
  const { user } = useAuth();
  const requestId = Number(searchParams.get('id'));

  const [replies, setReplies] = useState<ServiceRequestReply[]>([]);
  const [replyFiles, setReplyFiles] = useState<File[]>([]);
  const [submittingReply, setSubmittingReply] = useState(false);
  const [showAttachTech, setShowAttachTech] = useState(false);
  const [assigningTech, setAssigningTech] = useState(false);
  const [technicianId, setTechnicianId] = useState('');

  const { data: request, loading, refetch } = useFetch<ServiceRequest>(
    () => serviceRequestService.getById(requestId),
    [requestId]
  );
  const { data: statuses } = useFetch(() => statusService.getAll());

  // Load replies
  useEffect(() => {
    if (!requestId) return;
    serviceRequestService.getReplies(requestId)
      .then(res => setReplies(res.data))
      .catch(() => {});
  }, [requestId]);

  const { register, handleSubmit, reset, formState: { errors } } = useForm<ReplyFormData>({
    resolver: zodResolver(replySchema),
  });

  const onReplySubmit = async (data: ReplyFormData) => {
    setSubmittingReply(true);
    try {
      const res = await serviceRequestService.addReply({
        ServiceRequestID: requestId,
        Message: data.Message,
        StatusID: data.StatusID,
        Attachments: replyFiles,
      });
      setReplies(prev => [...prev, res.data]);
      reset();
      setReplyFiles([]);
      refetch();
      toast.success('Reply sent');
    } catch (e) {
      toast.error(getErrorMessage(e));
    } finally {
      setSubmittingReply(false);
    }
  };

  const handleAssignTech = async () => {
    if (!technicianId) return;
    setAssigningTech(true);
    try {
      await serviceRequestService.assignTechnician(requestId, Number(technicianId));
      toast.success('Technician assigned');
      setShowAttachTech(false);
      refetch();
    } catch (e) {
      toast.error(getErrorMessage(e));
    } finally {
      setAssigningTech(false);
    }
  };

  const canReply = user?.Role === 'technician' || user?.Role === 'hod' || user?.Role === 'requestor';
  const canAssign = user?.Role === 'hod' || user?.Role === 'admin';
  const canUpdateStatus = user?.Role === 'technician' || user?.Role === 'hod';

  if (!requestId) {
    return (
      <div className="text-center py-20 text-slate-400">
        <AlertCircle className="w-12 h-12 mx-auto mb-3 opacity-30" />
        <p>Invalid request ID</p>
        <Link href="/requests/request-list" className="mt-3 inline-block text-brand-600 text-sm hover:underline">
          ← Back to list
        </Link>
      </div>
    );
  }

  if (loading) {
    return <div className="flex items-center justify-center h-64"><Loader size="lg" text="Loading request…" /></div>;
  }

  if (!request) {
    return <div className="text-center py-20 text-slate-400">Request not found.</div>;
  }

  return (
    <div className="max-w-5xl mx-auto space-y-6 animate-fade-in">
      {/* Header */}
      <div className="flex items-start justify-between gap-4">
        <div className="flex items-center gap-3">
          <Link href="/requests/request-list"
            className="p-1.5 text-slate-500 hover:text-slate-900 hover:bg-slate-100 rounded-lg transition-colors">
            <ArrowLeft className="w-5 h-5" />
          </Link>
          <div>
            <div className="flex items-center gap-2">
              <h1 className="text-xl font-bold text-slate-900">{request.Title}</h1>
              <span className="text-sm text-slate-400">#{request.ServiceRequestID}</span>
            </div>
            <p className="text-sm text-slate-500 mt-0.5">{formatDate(request.CreatedAt, 'MMM dd, yyyy HH:mm')}</p>
          </div>
        </div>
        <StatusBadge label={request.StatusName ?? 'Unknown'} cssClass={request.StatusCssClass} />
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-3 gap-6">
        {/* Left: timeline */}
        <div className="xl:col-span-2 space-y-4">
          {/* Description card */}
          <div className="card">
            <h3 className="text-sm font-semibold text-slate-700 mb-3 flex items-center gap-2">
              <Tag className="w-4 h-4 text-brand-500" /> Description
            </h3>
            <p className="text-sm text-slate-700 whitespace-pre-wrap leading-relaxed">{request.Description}</p>

            {/* Attachments */}
            {request.Attachments && request.Attachments.length > 0 && (
              <div className="mt-4 pt-4 border-t border-slate-100">
                <p className="text-xs font-semibold text-slate-500 uppercase tracking-wide mb-2">Attachments</p>
                <div className="space-y-1.5">
                  {request.Attachments.map(att => (
                    <a key={att.AttachmentID} href={att.FilePath} target="_blank" rel="noopener noreferrer"
                      className="flex items-center gap-2 text-sm text-brand-600 hover:text-brand-800 hover:underline">
                      <Download className="w-3.5 h-3.5" />
                      {att.FileName}
                    </a>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* Reply Timeline */}
          <div className="card space-y-5">
            <h3 className="text-sm font-semibold text-slate-700 border-b border-slate-100 pb-3">
              Conversation Thread
            </h3>

            {replies.length === 0 ? (
              <div className="text-center py-8 text-slate-400">
                <Clock className="w-8 h-8 mx-auto mb-2 opacity-30" />
                <p className="text-sm">No replies yet. Be the first to respond.</p>
              </div>
            ) : (
              <div className="space-y-5">
                {replies.map(reply => (
                  <TimelineReply
                    key={reply.ReplyID}
                    reply={reply}
                    isCurrentUser={reply.UserID === user?.UserID}
                  />
                ))}
              </div>
            )}

            {/* Reply Form */}
            {canReply && (
              <form onSubmit={handleSubmit(onReplySubmit)} className="pt-4 border-t border-slate-100 space-y-3">
                <h4 className="text-xs font-semibold text-slate-500 uppercase tracking-wide">Add Reply</h4>
                <textarea
                  {...register('Message')}
                  rows={4}
                  placeholder="Write your reply…"
                  className="input resize-none"
                />
                {errors.Message && <p className="text-xs text-red-500">{errors.Message.message}</p>}

                {canUpdateStatus && statuses && (
                  <SelectInput
                    label="Update Status (optional)"
                    options={statuses.map(s => ({ value: s.ServiceRequestStatusID, label: s.ServiceRequestStatusName }))}
                    placeholder="Keep current status"
                    {...register('StatusID')}
                  />
                )}

                <FileUpload value={replyFiles} onChange={setReplyFiles} maxFiles={3} label="Attach files (optional)" />

                <div className="flex justify-end">
                  <button type="submit" disabled={submittingReply} className="btn-primary">
                    {submittingReply ? <Loader2 className="w-4 h-4 animate-spin" /> : <Send className="w-4 h-4" />}
                    {submittingReply ? 'Sending…' : 'Send Reply'}
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>

        {/* Right: meta sidebar */}
        <div className="space-y-4">
          {/* Request Info */}
          <div className="card space-y-3">
            <h3 className="text-sm font-semibold text-slate-700 border-b border-slate-100 pb-3">Request Info</h3>
            {[
              { label: 'Service Type', value: request.ServiceTypeName, icon: <Tag className="w-3.5 h-3.5" /> },
              { label: 'Request Type', value: request.ServiceRequestTypeName, icon: <Tag className="w-3.5 h-3.5" /> },
              { label: 'Department', value: request.ServiceDeptName, icon: <Building2 className="w-3.5 h-3.5" /> },
              { label: 'Requestor', value: request.RequestorName, icon: <User className="w-3.5 h-3.5" /> },
            ].map(item => (
              <div key={item.label} className="flex items-start gap-2">
                <span className="text-slate-400 mt-0.5">{item.icon}</span>
                <div>
                  <p className="text-xs text-slate-400">{item.label}</p>
                  <p className="text-sm text-slate-800 font-medium">{item.value || '—'}</p>
                </div>
              </div>
            ))}
            <div className="pt-2">
              <p className="text-xs text-slate-400 mb-1">Priority</p>
              <span className={cn('badge', PRIORITY_COLORS[request.PriorityLevel])}>
                {PRIORITY_LABELS[request.PriorityLevel]}
              </span>
            </div>
          </div>

          {/* Assignment */}
          <div className="card space-y-3">
            <h3 className="text-sm font-semibold text-slate-700 border-b border-slate-100 pb-3 flex items-center gap-2">
              <UserCheck className="w-4 h-4 text-brand-500" /> Assignment
            </h3>
            <div>
              <p className="text-xs text-slate-400">Assigned Technician</p>
              <p className="text-sm font-medium text-slate-800">{request.TechnicianName || 'Not assigned'}</p>
            </div>
            <div>
              <p className="text-xs text-slate-400">HOD</p>
              <p className="text-sm font-medium text-slate-800">{request.HODName || '—'}</p>
            </div>

            {canAssign && (
              <div className="pt-2">
                {!showAttachTech ? (
                  <button onClick={() => setShowAttachTech(true)} className="btn-secondary w-full justify-center text-xs">
                    <UserCheck className="w-3.5 h-3.5" />
                    {request.TechnicianName ? 'Reassign Technician' : 'Assign Technician'}
                  </button>
                ) : (
                  <div className="space-y-2">
                    <input
                      type="number"
                      value={technicianId}
                      onChange={e => setTechnicianId(e.target.value)}
                      placeholder="Staff ID"
                      className="input text-sm"
                    />
                    <div className="flex gap-2">
                      <button onClick={() => setShowAttachTech(false)} className="btn-secondary flex-1 justify-center text-xs">
                        Cancel
                      </button>
                      <button onClick={handleAssignTech} disabled={assigningTech || !technicianId}
                        className="btn-primary flex-1 justify-center text-xs">
                        {assigningTech && <Loader2 className="w-3 h-3 animate-spin" />}
                        Assign
                      </button>
                    </div>
                  </div>
                )}
              </div>
            )}
          </div>

          {/* Dates */}
          <div className="card space-y-3">
            <h3 className="text-sm font-semibold text-slate-700 border-b border-slate-100 pb-3 flex items-center gap-2">
              <Clock className="w-4 h-4 text-brand-500" /> Timeline
            </h3>
            {[
              { label: 'Created', value: formatDate(request.CreatedAt, 'MMM dd, yyyy HH:mm') },
              { label: 'Updated', value: request.UpdatedAt ? formatDate(request.UpdatedAt, 'MMM dd, yyyy HH:mm') : '—' },
              { label: 'Closed', value: request.ClosedAt ? formatDate(request.ClosedAt, 'MMM dd, yyyy HH:mm') : '—' },
            ].map(item => (
              <div key={item.label}>
                <p className="text-xs text-slate-400">{item.label}</p>
                <p className="text-sm font-medium text-slate-800">{item.value}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
