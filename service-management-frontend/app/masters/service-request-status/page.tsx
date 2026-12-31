// app/masters/service-request-status/page.tsx
'use client';
import { ColumnDef } from '@tanstack/react-table';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { useState } from 'react';
import { Loader2 } from 'lucide-react';
import toast from 'react-hot-toast';
import MasterPage from '@/components/MasterPage';
import { FormInput } from '@/components/FormInput';
import StatusBadge from '@/components/StatusBadge';
import { useFetch } from '@/hooks/useFetch';
import { statusService } from '@/services/masterService';
import { ServiceRequestStatus } from '@/types/service';
import { getErrorMessage } from '@/lib/utils';

const schema = z.object({
  ServiceRequestStatusName: z.string().min(1, 'Name is required'),
  ServiceRequestStatusSystemName: z.string().min(1, 'System name is required'),
  Sequence: z.coerce.number().min(1),
  Description: z.string().optional(),
  CssClass: z.string().optional(),
  IsOpen: z.boolean(),
  IsNoFurtherActionRequired: z.boolean(),
  IsAllowedForTechnician: z.boolean(),
});
type FormData = z.infer<typeof schema>;

function StatusForm({ item, onClose }: { item: ServiceRequestStatus | null; onClose: () => void }) {
  const [loading, setLoading] = useState(false);
  const { register, handleSubmit, formState: { errors } } = useForm<FormData>({
    resolver: zodResolver(schema),
    defaultValues: item ? {
      ServiceRequestStatusName: item.ServiceRequestStatusName,
      ServiceRequestStatusSystemName: item.ServiceRequestStatusSystemName,
      Sequence: item.Sequence,
      Description: item.Description ?? '',
      CssClass: item.CssClass ?? '',
      IsOpen: item.IsOpen,
      IsNoFurtherActionRequired: item.IsNoFurtherActionRequired,
      IsAllowedForTechnician: item.IsAllowedForTechnician,
    } : { IsOpen: true, IsNoFurtherActionRequired: false, IsAllowedForTechnician: false, Sequence: 1 },
  });

  const onSubmit = async (data: FormData) => {
    setLoading(true);
    try {
      if (item) {
        await statusService.update(item.ServiceRequestStatusID, data);
        toast.success('Status updated');
      } else {
        await statusService.create(data as Omit<ServiceRequestStatus, 'ServiceRequestStatusID'>);
        toast.success('Status created');
      }
      onClose();
    } catch (e) {
      toast.error(getErrorMessage(e));
    } finally {
      setLoading(false);
    }
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <FormInput label="Status Name" {...register('ServiceRequestStatusName')} error={errors.ServiceRequestStatusName?.message} required />
        <FormInput label="System Name" {...register('ServiceRequestStatusSystemName')} error={errors.ServiceRequestStatusSystemName?.message} required placeholder="e.g. OPEN, IN_PROGRESS" />
        <FormInput label="Sequence" type="number" {...register('Sequence')} error={errors.Sequence?.message} required />
        <FormInput label="CSS Class" {...register('CssClass')} placeholder="e.g. bg-green-100 text-green-700" hint="Tailwind classes for the badge" />
      </div>
      <FormInput label="Description" {...register('Description')} />

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-2">
        {[
          { key: 'IsOpen', label: 'Is Open Status' },
          { key: 'IsNoFurtherActionRequired', label: 'No Further Action' },
          { key: 'IsAllowedForTechnician', label: 'Allowed for Technician' },
        ].map(f => (
          <label key={f.key} className="flex items-center gap-2.5 cursor-pointer p-3 rounded-lg border border-slate-100 hover:bg-surface-50">
            <input type="checkbox" {...register(f.key as keyof FormData)} className="w-4 h-4 accent-brand-600 rounded" />
            <span className="text-sm text-slate-700">{f.label}</span>
          </label>
        ))}
      </div>

      <div className="flex justify-end gap-3 pt-2">
        <button type="button" onClick={onClose} className="btn-secondary">Cancel</button>
        <button type="submit" disabled={loading} className="btn-primary">
          {loading && <Loader2 className="w-4 h-4 animate-spin" />}
          {item ? 'Update' : 'Create'}
        </button>
      </div>
    </form>
  );
}

export default function ServiceRequestStatusPage() {
  const { data, loading, refetch } = useFetch(() => statusService.getAll());
  const list = data ?? [];

  const columns: ColumnDef<ServiceRequestStatus, unknown>[] = [
    { accessorKey: 'Sequence', header: '#', size: 60 },
    { accessorKey: 'ServiceRequestStatusName', header: 'Status Name',
      cell: ({ row }) => (
        <StatusBadge label={row.original.ServiceRequestStatusName} cssClass={row.original.CssClass} />
      ),
    },
    { accessorKey: 'ServiceRequestStatusSystemName', header: 'System Name',
      cell: ({ getValue }) => <code className="text-xs bg-slate-100 px-2 py-0.5 rounded">{getValue() as string}</code>,
    },
    { accessorKey: 'IsOpen', header: 'Open?',
      cell: ({ getValue }) => getValue() ? <span className="badge bg-emerald-100 text-emerald-700">Yes</span> : <span className="badge bg-slate-100 text-slate-500">No</span>,
    },
    { accessorKey: 'IsAllowedForTechnician', header: 'Technician?',
      cell: ({ getValue }) => getValue() ? <span className="badge bg-blue-100 text-blue-700">Yes</span> : <span className="badge bg-slate-100 text-slate-500">No</span>,
    },
    { accessorKey: 'Description', header: 'Description',
      cell: ({ getValue }) => <span className="text-slate-400">{(getValue() as string) || '—'}</span>,
    },
  ];

  return (
    <MasterPage
      title="Service Request Status"
      description="Manage all status definitions for service requests"
      data={list}
      loading={loading}
      columns={columns}
      onFetch={refetch}
      onDelete={async (item) => { await statusService.delete(item.ServiceRequestStatusID); }}
      getIdKey={(item) => item.ServiceRequestStatusID}
      renderForm={(item, onClose) => <StatusForm item={item} onClose={onClose} />}
    />
  );
}
