// app/masters/service-type/page.tsx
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
import { serviceTypeService } from '@/services/masterService';
import { ServiceType } from '@/types/service';
import { getErrorMessage } from '@/lib/utils';

const schema = z.object({
  ServiceTypeName: z.string().min(1, 'Name is required'),
  Description: z.string().optional(),
  Sequence: z.coerce.number().min(1),
  IsForStaff: z.boolean(),
  IsForStudent: z.boolean(),
});
type FormData = z.infer<typeof schema>;

function ServiceTypeForm({ item, onClose }: { item: ServiceType | null; onClose: () => void }) {
  const [loading, setLoading] = useState(false);
  const { register, handleSubmit, formState: { errors } } = useForm<FormData>({
    resolver: zodResolver(schema),
    defaultValues: item ?? { IsForStaff: true, IsForStudent: false, Sequence: 1 },
  });

  const onSubmit = async (data: FormData) => {
    setLoading(true);
    try {
      if (item) {
        await serviceTypeService.update(item.ServiceTypeID, data);
        toast.success('Service type updated');
      } else {
        await serviceTypeService.create(data as Omit<ServiceType, 'ServiceTypeID'>);
        toast.success('Service type created');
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
        <div className="sm:col-span-2">
          <FormInput label="Service Type Name" {...register('ServiceTypeName')} error={errors.ServiceTypeName?.message} required />
        </div>
        <FormInput label="Sequence" type="number" {...register('Sequence')} error={errors.Sequence?.message} required />
        <div className="sm:col-span-2">
          <FormInput label="Description" {...register('Description')} />
        </div>
      </div>
      <div className="flex gap-4">
        {[{ key: 'IsForStaff', label: 'For Staff' }, { key: 'IsForStudent', label: 'For Students' }].map(f => (
          <label key={f.key} className="flex items-center gap-2.5 cursor-pointer p-3 rounded-lg border border-slate-100 hover:bg-surface-50">
            <input type="checkbox" {...register(f.key as keyof FormData)} className="w-4 h-4 accent-brand-600" />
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

export default function ServiceTypePage() {
  const { data, loading, refetch } = useFetch(() => serviceTypeService.getAll());
  const list = data ?? [];

  const columns: ColumnDef<ServiceType, unknown>[] = [
    { accessorKey: 'Sequence', header: '#', size: 60 },
    { accessorKey: 'ServiceTypeName', header: 'Service Type Name',
      cell: ({ getValue }) => <span className="font-medium text-slate-900">{getValue() as string}</span>,
    },
    { accessorKey: 'IsForStaff', header: 'Staff',
      cell: ({ getValue }) => getValue() ? <span className="badge bg-blue-100 text-blue-700">Yes</span> : <span className="badge bg-slate-100 text-slate-500">No</span>,
    },
    { accessorKey: 'IsForStudent', header: 'Student',
      cell: ({ getValue }) => getValue() ? <span className="badge bg-emerald-100 text-emerald-700">Yes</span> : <span className="badge bg-slate-100 text-slate-500">No</span>,
    },
    { accessorKey: 'Description', header: 'Description',
      cell: ({ getValue }) => <span className="text-slate-400">{(getValue() as string) || '—'}</span>,
    },
  ];

  return (
    <MasterPage
      title="Service Type"
      description="Manage categories of service types"
      data={list}
      loading={loading}
      columns={columns}
      onFetch={refetch}
      onDelete={async (item) => { await serviceTypeService.delete(item.ServiceTypeID); }}
      getIdKey={(item) => item.ServiceTypeID}
      renderForm={(item, onClose) => <ServiceTypeForm item={item} onClose={onClose} />}
    />
  );
}
