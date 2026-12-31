// app/masters/service-department/page.tsx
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
import { useFetch } from '@/hooks/useFetch';
import { deptService } from '@/services/masterService';
import { ServiceDept } from '@/types/service';
import { getErrorMessage } from '@/lib/utils';

const schema = z.object({
  ServiceDeptName: z.string().min(1, 'Department name is required'),
  CampusID: z.coerce.number().optional(),
  Description: z.string().optional(),
  CCEmailToCSV: z.string().optional(),
  IsRequestTitleDisable: z.boolean(),
});
type FormData = z.infer<typeof schema>;

function DeptForm({ item, onClose }: { item: ServiceDept | null; onClose: () => void }) {
  const [loading, setLoading] = useState(false);
  const { register, handleSubmit, formState: { errors } } = useForm<FormData>({
    resolver: zodResolver(schema),
    defaultValues: item ?? { IsRequestTitleDisable: false },
  });

  const onSubmit = async (data: FormData) => {
    setLoading(true);
    try {
      if (item) {
        await deptService.update(item.ServiceDeptID, data);
        toast.success('Department updated');
      } else {
        await deptService.create(data as Omit<ServiceDept, 'ServiceDeptID'>);
        toast.success('Department created');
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
        <FormInput label="Department Name" {...register('ServiceDeptName')} error={errors.ServiceDeptName?.message} required />
        <FormInput label="Campus ID" type="number" {...register('CampusID')} />
        <div className="sm:col-span-2">
          <FormInput label="CC Email (CSV)" {...register('CCEmailToCSV')} placeholder="admin@example.com, mgr@example.com" hint="Comma-separated email addresses" />
        </div>
        <div className="sm:col-span-2">
          <FormInput label="Description" {...register('Description')} />
        </div>
      </div>
      <label className="flex items-center gap-2.5 cursor-pointer p-3 rounded-lg border border-slate-100 hover:bg-surface-50 w-fit">
        <input type="checkbox" {...register('IsRequestTitleDisable')} className="w-4 h-4 accent-brand-600" />
        <span className="text-sm text-slate-700">Disable Request Title for this department</span>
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

export default function ServiceDepartmentPage() {
  const { data, loading, refetch } = useFetch(() => deptService.getAll());
  const list = data ?? [];

  const columns: ColumnDef<ServiceDept, unknown>[] = [
    { accessorKey: 'ServiceDeptName', header: 'Department Name',
      cell: ({ getValue }) => <span className="font-medium text-slate-900">{getValue() as string}</span>,
    },
    { accessorKey: 'CampusID', header: 'Campus',
      cell: ({ getValue }) => (getValue() as number) || <span className="text-slate-400">—</span>,
    },
    { accessorKey: 'CCEmailToCSV', header: 'CC Email',
      cell: ({ getValue }) => <span className="text-xs text-slate-500 truncate max-w-[200px] block">{(getValue() as string) || '—'}</span>,
    },
    { accessorKey: 'IsRequestTitleDisable', header: 'Title Disabled?',
      cell: ({ getValue }) => getValue()
        ? <span className="badge bg-amber-100 text-amber-700">Yes</span>
        : <span className="badge bg-emerald-100 text-emerald-700">No</span>,
    },
    { accessorKey: 'Description', header: 'Description',
      cell: ({ getValue }) => <span className="text-slate-400">{(getValue() as string) || '—'}</span>,
    },
  ];

  return (
    <MasterPage
      title="Service Department"
      description="Manage service departments and their configurations"
      data={list}
      loading={loading}
      columns={columns}
      onFetch={refetch}
      onDelete={async (item) => { await deptService.delete(item.ServiceDeptID); }}
      getIdKey={(item) => item.ServiceDeptID}
      renderForm={(item, onClose) => <DeptForm item={item} onClose={onClose} />}
    />
  );
}
