// app/masters/service-department-person/page.tsx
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
import { SelectInput } from '@/components/SelectInput';
import { useFetch } from '@/hooks/useFetch';
import { deptPersonService, deptService } from '@/services/masterService';
import { ServiceDeptPerson } from '@/types/service';
import { formatDate, getErrorMessage } from '@/lib/utils';

const schema = z.object({
  ServiceDeptID: z.coerce.number().min(1, 'Department is required'),
  StaffID: z.coerce.number().min(1, 'Staff ID is required'),
  FromDate: z.string().min(1, 'From date is required'),
  ToDate: z.string().optional(),
  IsHODStaff: z.boolean(),
  Description: z.string().optional(),
});
type FormData = z.infer<typeof schema>;

function DeptPersonForm({ item, onClose }: { item: ServiceDeptPerson | null; onClose: () => void }) {
  const [loading, setLoading] = useState(false);
  const { data: depts } = useFetch(() => deptService.getAll());
  const { register, handleSubmit, formState: { errors } } = useForm<FormData>({
    resolver: zodResolver(schema),
    defaultValues: item ? { ...item, FromDate: item.FromDate?.slice(0, 10), ToDate: item.ToDate?.slice(0, 10) }
      : { IsHODStaff: false },
  });

  const onSubmit = async (data: FormData) => {
    setLoading(true);
    try {
      if (item) {
        await deptPersonService.update(item.ServiceDeptPersonID, data);
        toast.success('Record updated');
      } else {
        await deptPersonService.create(data as Omit<ServiceDeptPerson, 'ServiceDeptPersonID'>);
        toast.success('Record created');
      }
      onClose();
    } catch (e) {
      toast.error(getErrorMessage(e));
    } finally {
      setLoading(false);
    }
  };

  const deptOptions = (depts ?? []).map(d => ({ value: d.ServiceDeptID, label: d.ServiceDeptName }));

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <SelectInput label="Department" options={deptOptions} placeholder="Select department"
          {...register('ServiceDeptID')} error={errors.ServiceDeptID?.message} required />
        <FormInput label="Staff ID" type="number" {...register('StaffID')} error={errors.StaffID?.message} required />
        <FormInput label="From Date" type="date" {...register('FromDate')} error={errors.FromDate?.message} required />
        <FormInput label="To Date" type="date" {...register('ToDate')} />
        <div className="sm:col-span-2">
          <FormInput label="Description" {...register('Description')} />
        </div>
      </div>
      <label className="flex items-center gap-2.5 cursor-pointer p-3 rounded-lg border border-slate-100 hover:bg-surface-50 w-fit">
        <input type="checkbox" {...register('IsHODStaff')} className="w-4 h-4 accent-brand-600" />
        <span className="text-sm text-slate-700">Is HOD Staff</span>
      </label>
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

export default function ServiceDeptPersonPage() {
  const { data, loading, refetch } = useFetch(() => deptPersonService.getAll());
  const list = data ?? [];

  const columns: ColumnDef<ServiceDeptPerson, unknown>[] = [
    { accessorKey: 'ServiceDeptName', header: 'Department',
      cell: ({ getValue }) => <span className="font-medium">{(getValue() as string) || '—'}</span>,
    },
    { accessorKey: 'StaffID', header: 'Staff ID' },
    { accessorKey: 'StaffName', header: 'Staff Name',
      cell: ({ getValue }) => (getValue() as string) || <span className="text-slate-400">—</span>,
    },
    { accessorKey: 'FromDate', header: 'From', cell: ({ getValue }) => formatDate(getValue() as string) },
    { accessorKey: 'ToDate', header: 'To',
      cell: ({ getValue }) => getValue() ? formatDate(getValue() as string) : <span className="text-slate-400">Ongoing</span>,
    },
    { accessorKey: 'IsHODStaff', header: 'HOD Staff',
      cell: ({ getValue }) => getValue()
        ? <span className="badge bg-purple-100 text-purple-700">HOD</span>
        : <span className="badge bg-slate-100 text-slate-500">Staff</span>,
    },
  ];

  return (
    <MasterPage
      title="Department Person"
      description="Manage staff assigned to service departments"
      data={list}
      loading={loading}
      columns={columns}
      onFetch={refetch}
      onDelete={async (item) => { await deptPersonService.delete(item.ServiceDeptPersonID); }}
      getIdKey={(item) => item.ServiceDeptPersonID}
      renderForm={(item, onClose) => <DeptPersonForm item={item} onClose={onClose} />}
    />
  );
}
