// app/requests/request-list/page.tsx
'use client';
import { useState } from 'react';
import { ColumnDef } from '@tanstack/react-table';
import { PlusCircle, Filter, X } from 'lucide-react';
import Link from 'next/link';
import DataTable from '@/components/DataTable';
import StatusBadge from '@/components/StatusBadge';
import { useFetch } from '@/hooks/useFetch';
import { serviceRequestService } from '@/services/serviceRequestService';
import { statusService, deptService } from '@/services/masterService';
import { ServiceRequest, RequestFilters } from '@/types/request';
import { formatDate, cn } from '@/lib/utils';
import { PRIORITY_LABELS, PRIORITY_COLORS } from '@/types/service';

export default function RequestListPage() {
  const [filters, setFilters] = useState<RequestFilters>({ Page: 1, PageSize: 20 });
  const [showFilters, setShowFilters] = useState(false);

  const { data: pagedData, loading } = useFetch(
    () => serviceRequestService.getAll(filters),
    [JSON.stringify(filters)]
  );
  const { data: statuses } = useFetch(() => statusService.getAll());
  const { data: depts } = useFetch(() => deptService.getAll());

  const requests = pagedData?.data ?? [];

  const clearFilters = () => setFilters({ Page: 1, PageSize: 20 });

  const columns: ColumnDef<ServiceRequest, unknown>[] = [
    {
      accessorKey: 'ServiceRequestID', header: 'ID', size: 70,
      cell: ({ getValue }) => <span className="font-mono text-xs text-slate-500">#{getValue() as number}</span>,
    },
    {
      accessorKey: 'Title', header: 'Title',
      cell: ({ row }) => (
        <div>
          <Link href={`/requests/request-details?id=${row.original.ServiceRequestID}`}
            className="font-medium text-slate-900 hover:text-brand-600 transition-colors">
            {row.original.Title}
          </Link>
          <p className="text-xs text-slate-400 mt-0.5">{row.original.ServiceRequestTypeName}</p>
        </div>
      ),
    },
    {
      accessorKey: 'ServiceDeptName', header: 'Department',
      cell: ({ getValue }) => <span className="text-slate-600">{(getValue() as string) || '—'}</span>,
    },
    {
      accessorKey: 'RequestorName', header: 'Requestor',
      cell: ({ getValue }) => <span className="text-slate-600">{(getValue() as string) || '—'}</span>,
    },
    {
      accessorKey: 'PriorityLevel', header: 'Priority',
      cell: ({ getValue }) => {
        const v = getValue() as number;
        return <span className={cn('badge', PRIORITY_COLORS[v])}>{PRIORITY_LABELS[v]}</span>;
      },
    },
    {
      accessorKey: 'StatusName', header: 'Status',
      cell: ({ row }) => <StatusBadge label={row.original.StatusName ?? 'Unknown'} cssClass={row.original.StatusCssClass} />,
    },
    {
      accessorKey: 'TechnicianName', header: 'Technician',
      cell: ({ getValue }) => (getValue() as string) || <span className="text-slate-300 text-xs">Unassigned</span>,
    },
    {
      accessorKey: 'CreatedAt', header: 'Created',
      cell: ({ getValue }) => <span className="text-slate-400 text-xs">{formatDate(getValue() as string)}</span>,
    },
    {
      id: 'actions', header: '',
      cell: ({ row }) => (
        <Link href={`/requests/request-details?id=${row.original.ServiceRequestID}`}
          className="text-xs font-medium text-brand-600 hover:underline">View →</Link>
      ),
    },
  ];

  return (
    <div className="space-y-5 animate-fade-in">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-xl font-bold text-slate-900">Service Requests</h1>
          <p className="text-sm text-slate-500 mt-0.5">{pagedData?.total ?? 0} total requests</p>
        </div>
        <div className="flex items-center gap-2">
          <button onClick={() => setShowFilters(!showFilters)}
            className={cn('btn-secondary', showFilters && 'bg-brand-50 border-brand-200 text-brand-700')}>
            <Filter className="w-4 h-4" /> Filters
          </button>
          <Link href="/requests/create-request" className="btn-primary">
            <PlusCircle className="w-4 h-4" /> New Request
          </Link>
        </div>
      </div>

      {showFilters && (
        <div className="card animate-slide-up">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-sm font-semibold text-slate-900">Filter Requests</h3>
            <button onClick={clearFilters} className="text-xs text-slate-400 hover:text-slate-700 flex items-center gap-1">
              <X className="w-3 h-3" /> Clear all
            </button>
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
            <div>
              <label className="label">Status</label>
              <select value={filters.StatusID ?? ''}
                onChange={e => setFilters(f => ({ ...f, StatusID: e.target.value ? Number(e.target.value) : undefined }))}
                className="input text-sm">
                <option value="">All Statuses</option>
                {(statuses ?? []).map(s => <option key={s.ServiceRequestStatusID} value={s.ServiceRequestStatusID}>{s.ServiceRequestStatusName}</option>)}
              </select>
            </div>
            <div>
              <label className="label">Department</label>
              <select value={filters.ServiceDeptID ?? ''}
                onChange={e => setFilters(f => ({ ...f, ServiceDeptID: e.target.value ? Number(e.target.value) : undefined }))}
                className="input text-sm">
                <option value="">All Departments</option>
                {(depts ?? []).map(d => <option key={d.ServiceDeptID} value={d.ServiceDeptID}>{d.ServiceDeptName}</option>)}
              </select>
            </div>
            <div>
              <label className="label">Priority</label>
              <select value={filters.PriorityLevel ?? ''}
                onChange={e => setFilters(f => ({ ...f, PriorityLevel: e.target.value ? Number(e.target.value) : undefined }))}
                className="input text-sm">
                <option value="">All Priorities</option>
                {[1, 2, 3, 4].map(v => <option key={v} value={v}>{PRIORITY_LABELS[v]}</option>)}
              </select>
            </div>
            <div>
              <label className="label">From Date</label>
              <input type="date" value={filters.DateFrom ?? ''}
                onChange={e => setFilters(f => ({ ...f, DateFrom: e.target.value || undefined }))}
                className="input text-sm" />
            </div>
          </div>
        </div>
      )}

      <div className="card p-0 overflow-hidden">
        <div className="p-4">
          <DataTable data={requests} columns={columns} loading={loading} searchPlaceholder="Search requests…" />
        </div>
      </div>
    </div>
  );
}
