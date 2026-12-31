// app/dashboard/requestor/page.tsx
'use client';
import { ClipboardList, Clock, CheckCircle2, AlertCircle, PlusCircle } from 'lucide-react';
import Link from 'next/link';
import StatCard from '@/components/StatCard';
import StatusBadge from '@/components/StatusBadge';
import { CardSkeleton } from '@/components/Loader';
import { useFetch } from '@/hooks/useFetch';
import { serviceRequestService } from '@/services/serviceRequestService';
import { formatDate } from '@/lib/utils';
import { PRIORITY_LABELS, PRIORITY_COLORS } from '@/types/service';
import { cn } from '@/lib/utils';

export default function RequestorDashboard() {
  const { data: stats, loading } = useFetch(() => serviceRequestService.getDashboardStats());

  return (
    <div className="space-y-6 animate-fade-in">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-xl font-bold text-slate-900">My Dashboard</h1>
          <p className="text-sm text-slate-500 mt-0.5">Track and manage your service requests</p>
        </div>
        <Link href="/requests/create-request" className="btn-primary">
          <PlusCircle className="w-4 h-4" />
          New Request
        </Link>
      </div>

      {/* Stats */}
      {loading ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
          {[...Array(4)].map((_, i) => <CardSkeleton key={i} />)}
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
          <StatCard title="Total Requests" value={stats?.total ?? 0} icon={ClipboardList} color="indigo" subtitle="All time" />
          <StatCard title="Pending" value={stats?.pending ?? 0} icon={Clock} color="amber" subtitle="Awaiting action" />
          <StatCard title="In Progress" value={stats?.inProgress ?? 0} icon={AlertCircle} color="blue" subtitle="Being handled" />
          <StatCard title="Closed" value={stats?.closed ?? 0} icon={CheckCircle2} color="emerald" subtitle="Resolved" />
        </div>
      )}

      {/* Recent Requests */}
      <div className="card">
        <div className="flex items-center justify-between mb-5">
          <h2 className="font-semibold text-slate-900">Recent Requests</h2>
          <Link href="/requests/request-list" className="text-xs text-brand-600 hover:text-brand-700 font-medium">
            View all →
          </Link>
        </div>

        {loading ? (
          <div className="space-y-3">
            {[...Array(4)].map((_, i) => (
              <div key={i} className="h-14 bg-slate-100 rounded-lg animate-skeleton" />
            ))}
          </div>
        ) : stats?.recentRequests?.length ? (
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-slate-100">
                  <th className="table-th">Title</th>
                  <th className="table-th">Type</th>
                  <th className="table-th">Priority</th>
                  <th className="table-th">Status</th>
                  <th className="table-th">Created</th>
                  <th className="table-th"></th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-50">
                {stats.recentRequests.map(req => (
                  <tr key={req.ServiceRequestID} className="hover:bg-surface-50 transition-colors">
                    <td className="table-td font-medium text-slate-900 max-w-[200px] truncate">{req.Title}</td>
                    <td className="table-td text-slate-500">{req.ServiceRequestTypeName}</td>
                    <td className="table-td">
                      <span className={cn('badge', PRIORITY_COLORS[req.PriorityLevel])}>
                        {PRIORITY_LABELS[req.PriorityLevel]}
                      </span>
                    </td>
                    <td className="table-td">
                      <StatusBadge label={req.StatusName ?? 'Unknown'} cssClass={req.StatusCssClass} />
                    </td>
                    <td className="table-td text-slate-400">{formatDate(req.CreatedAt)}</td>
                    <td className="table-td">
                      <Link href={`/requests/request-details?id=${req.ServiceRequestID}`}
                        className="text-xs text-brand-600 hover:underline font-medium">View</Link>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        ) : (
          <div className="text-center py-12 text-slate-400">
            <ClipboardList className="w-10 h-10 mx-auto mb-3 opacity-30" />
            <p className="text-sm">No requests yet</p>
            <Link href="/requests/create-request" className="mt-3 inline-block text-sm text-brand-600 hover:underline">
              Create your first request →
            </Link>
          </div>
        )}
      </div>
    </div>
  );
}
