// app/dashboard/hod/page.tsx
'use client';
import { ClipboardList, Clock, CheckCircle2, AlertCircle, UserCheck, BarChart3 } from 'lucide-react';
import Link from 'next/link';
import StatCard from '@/components/StatCard';
import StatusBadge from '@/components/StatusBadge';
import { CardSkeleton } from '@/components/Loader';
import { useFetch } from '@/hooks/useFetch';
import { serviceRequestService } from '@/services/serviceRequestService';
import { formatDate } from '@/lib/utils';
import { PRIORITY_LABELS, PRIORITY_COLORS } from '@/types/service';
import { cn } from '@/lib/utils';

export default function HODDashboard() {
  const { data: stats, loading } = useFetch(() => serviceRequestService.getDashboardStats());

  return (
    <div className="space-y-6 animate-fade-in">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-xl font-bold text-slate-900">HOD Dashboard</h1>
          <p className="text-sm text-slate-500 mt-0.5">Department overview and request management</p>
        </div>
      </div>

      {/* Stats */}
      {loading ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
          {[...Array(4)].map((_, i) => <CardSkeleton key={i} />)}
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
          <StatCard title="Total Requests" value={stats?.total ?? 0} icon={ClipboardList} color="indigo" />
          <StatCard title="Pending Approval" value={stats?.pending ?? 0} icon={Clock} color="amber" />
          <StatCard title="In Progress" value={stats?.inProgress ?? 0} icon={AlertCircle} color="blue" />
          <StatCard title="Closed" value={stats?.closed ?? 0} icon={CheckCircle2} color="emerald" />
        </div>
      )}

      <div className="grid grid-cols-1 xl:grid-cols-3 gap-6">
        {/* Department breakdown */}
        <div className="card">
          <div className="flex items-center gap-2 mb-4">
            <BarChart3 className="w-4 h-4 text-brand-500" />
            <h2 className="font-semibold text-slate-900">By Department</h2>
          </div>
          {loading ? (
            <div className="space-y-3">
              {[...Array(4)].map((_, i) => <div key={i} className="h-8 bg-slate-100 rounded animate-skeleton" />)}
            </div>
          ) : stats?.byDept?.length ? (
            <div className="space-y-3">
              {stats.byDept.map(d => {
                const pct = stats.total ? Math.round((d.count / stats.total) * 100) : 0;
                return (
                  <div key={d.name}>
                    <div className="flex items-center justify-between text-xs mb-1">
                      <span className="text-slate-600 font-medium">{d.name}</span>
                      <span className="text-slate-400">{d.count}</span>
                    </div>
                    <div className="h-1.5 bg-slate-100 rounded-full overflow-hidden">
                      <div className="h-full bg-brand-500 rounded-full" style={{ width: `${pct}%` }} />
                    </div>
                  </div>
                );
              })}
            </div>
          ) : (
            <p className="text-sm text-slate-400 text-center py-8">No data</p>
          )}
        </div>

        {/* Recent requests */}
        <div className="card xl:col-span-2">
          <div className="flex items-center justify-between mb-4">
            <h2 className="font-semibold text-slate-900">Recent Requests</h2>
            <Link href="/requests/request-list" className="text-xs text-brand-600 hover:text-brand-700 font-medium">View all →</Link>
          </div>
          {loading ? (
            <div className="space-y-3">{[...Array(5)].map((_, i) => <div key={i} className="h-12 bg-slate-100 rounded-lg animate-skeleton" />)}</div>
          ) : stats?.recentRequests?.length ? (
            <div className="space-y-2">
              {stats.recentRequests.map(req => (
                <div key={req.ServiceRequestID} className="flex items-center gap-3 p-3 rounded-xl bg-surface-50 hover:bg-surface-100 transition-colors">
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-medium text-slate-900 truncate">{req.Title}</p>
                    <p className="text-xs text-slate-400 mt-0.5">{req.RequestorName} · {formatDate(req.CreatedAt)}</p>
                  </div>
                  <span className={cn('badge flex-shrink-0', PRIORITY_COLORS[req.PriorityLevel])}>
                    {PRIORITY_LABELS[req.PriorityLevel]}
                  </span>
                  <StatusBadge label={req.StatusName ?? 'Unknown'} cssClass={req.StatusCssClass} />
                  <Link href={`/requests/request-details?id=${req.ServiceRequestID}`}
                    className="text-xs text-brand-600 hover:underline font-medium flex-shrink-0">
                    <UserCheck className="w-4 h-4" />
                  </Link>
                </div>
              ))}
            </div>
          ) : (
            <p className="text-sm text-slate-400 text-center py-8">No recent requests</p>
          )}
        </div>
      </div>
    </div>
  );
}
