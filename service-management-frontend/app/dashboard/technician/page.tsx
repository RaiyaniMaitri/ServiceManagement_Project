// app/dashboard/technician/page.tsx
'use client';
import { ClipboardList, Clock, CheckCircle2, Wrench } from 'lucide-react';
import Link from 'next/link';
import StatCard from '@/components/StatCard';
import StatusBadge from '@/components/StatusBadge';
import { CardSkeleton } from '@/components/Loader';
import { useFetch } from '@/hooks/useFetch';
import { serviceRequestService } from '@/services/serviceRequestService';
import { formatDate } from '@/lib/utils';
import { PRIORITY_LABELS, PRIORITY_COLORS } from '@/types/service';
import { cn } from '@/lib/utils';

export default function TechnicianDashboard() {
  const { data: stats, loading } = useFetch(() => serviceRequestService.getDashboardStats());

  return (
    <div className="space-y-6 animate-fade-in">
      <div>
        <h1 className="text-xl font-bold text-slate-900">Technician Dashboard</h1>
        <p className="text-sm text-slate-500 mt-0.5">Your assigned service requests</p>
      </div>

      {loading ? (
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          {[...Array(3)].map((_, i) => <CardSkeleton key={i} />)}
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <StatCard title="Assigned to Me" value={stats?.total ?? 0} icon={ClipboardList} color="indigo" />
          <StatCard title="Open" value={stats?.inProgress ?? 0} icon={Wrench} color="amber" />
          <StatCard title="Resolved" value={stats?.closed ?? 0} icon={CheckCircle2} color="emerald" />
        </div>
      )}

      <div className="card">
        <div className="flex items-center justify-between mb-4">
          <h2 className="font-semibold text-slate-900">My Assigned Requests</h2>
          <Link href="/requests/request-list" className="text-xs text-brand-600 hover:text-brand-700 font-medium">View all →</Link>
        </div>

        {loading ? (
          <div className="space-y-3">{[...Array(5)].map((_, i) => <div key={i} className="h-16 bg-slate-100 rounded-lg animate-skeleton" />)}</div>
        ) : stats?.recentRequests?.length ? (
          <div className="space-y-2">
            {stats.recentRequests.map(req => (
              <Link
                key={req.ServiceRequestID}
                href={`/requests/request-details?id=${req.ServiceRequestID}`}
                className="flex items-center gap-4 p-4 rounded-xl border border-slate-100 hover:border-brand-200 hover:bg-brand-50/30 transition-colors group"
              >
                <div className="w-2 h-2 rounded-full bg-brand-500 flex-shrink-0" />
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-semibold text-slate-900 truncate group-hover:text-brand-700">{req.Title}</p>
                  <p className="text-xs text-slate-400 mt-0.5">
                    {req.ServiceDeptName} · {req.RequestorName} · {formatDate(req.CreatedAt)}
                  </p>
                </div>
                <span className={cn('badge flex-shrink-0', PRIORITY_COLORS[req.PriorityLevel])}>
                  {PRIORITY_LABELS[req.PriorityLevel]}
                </span>
                <StatusBadge label={req.StatusName ?? 'Unknown'} cssClass={req.StatusCssClass} />
              </Link>
            ))}
          </div>
        ) : (
          <div className="text-center py-12 text-slate-400">
            <Clock className="w-10 h-10 mx-auto mb-3 opacity-30" />
            <p className="text-sm">No requests assigned to you yet</p>
          </div>
        )}
      </div>
    </div>
  );
}
