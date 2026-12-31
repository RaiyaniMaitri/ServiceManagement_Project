// app/masters/service-request-type-wise-person/page.tsx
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
import { requestTypePersonService, requestTypeService } from '@/services/masterService';
import { ServiceRequestTypeWisePerson } from '@/types/service';
import { formatDate, getErrorMessage } from '@/lib/utils';

const schema = z.object({
  ServiceRequestTypeID: z.coerce.number().min(1, 'Request type is required'),
  StaffID: z.coerce.number().min(1, 'Staff ID is required'),
  FromDate: z.string().min(1, 'From date required'),
  ToDate: z.string().optional(),
});
type FormData = z.infer<typeof schema>;

function TypePersonForm({ item, onClose }: { item: ServiceRequestTypeWisePerson | null; onClose: () => void }) {
  const [loading, setLoading] = useState(false);
  const { data: reqTypes } = useFetch(() => requestTypeService.getAll());
  const { register, handleSubmit, formState: { errors } } = useForm<FormData>({
    resolver: zodResolver(schema),
    defaultValues: item ? { ...item, FromDate: item.FromDate?.slice(0, 10), ToDate: item.ToDate?.slice(0, 10) } : {},
  });

  const onSubmit = async (data: FormData) => {
    setLoading(true);
    try {
      if (item) {
        await requestTypePersonService.update(item.ServiceRequestTypeWisePersonID, data);
        toast.success('Mapping updated');
      } else {
        await requestTypePersonService.create(data as Omit<ServiceRequestTypeWisePerson, 'ServiceRequestTypeWisePersonID'>);
        toast.success('Mapping created');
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
          <SelectInput label="Service Request Type"
            options={(reqTypes ?? []).map(r => ({ value: r.ServiceRequestTypeID, label: r.ServiceRequestTypeName }))}
            placeholder="Select request type" {...register('ServiceRequestTypeID')} error={errors.ServiceRequestTypeID?.message} required />
        </div>
        <FormInput label="Staff ID" type="number" {...register('StaffID')} error={errors.StaffID?.message} required />
        <FormInput label="From Date" type="date" {...register('FromDate')} error={errors.FromDate?.message} required />
        <FormInput label="To Date" type="date" {...register('ToDate')} />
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

export default function ServiceRequestTypeWisePersonPage() {
  const { data, loading, refetch } = useFetch(() => requestTypePersonService.getAll());
  const list = data ?? [];

  const columns: ColumnDef<ServiceRequestTypeWisePerson, unknown>[] = [
    { accessorKey: 'ServiceRequestTypeName', header: 'Request Type',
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
  ];

  return (
    <MasterPage
      title="Type Wise Person Mapping"
      description="Map staff to specific service request types"
      data={list}
      loading={loading}
      columns={columns}
      onFetch={refetch}
      onDelete={async (item) => { await requestTypePersonService.delete(item.ServiceRequestTypeWisePersonID); }}
      getIdKey={(item) => item.ServiceRequestTypeWisePersonID}
      renderForm={(item, onClose) => <TypePersonForm item={item} onClose={onClose} />}
    />
  );
}
