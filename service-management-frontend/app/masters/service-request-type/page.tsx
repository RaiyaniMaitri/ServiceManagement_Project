// app/masters/service-request-type/page.tsx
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
import { requestTypeService, serviceTypeService, deptService } from '@/services/masterService';
import { ServiceRequestType } from '@/types/service';
import { getErrorMessage } from '@/lib/utils';
import { PRIORITY_LABELS, PRIORITY_COLORS } from '@/types/service';
import { cn } from '@/lib/utils';

const schema = z.object({
  ServiceTypeID: z.coerce.number().min(1, 'Service type is required'),
  ServiceDeptID: z.coerce.number().min(1, 'Department is required'),
  ServiceRequestTypeName: z.string().min(1, 'Name is required'),
  Description: z.string().optional(),
  DefaultPriorityLevel: z.coerce.number().min(1).max(4),
  ReminderDaysAfterAssignment: z.coerce.number().optional(),
  IsMandatoryResource: z.boolean(),
});
type FormData = z.infer<typeof schema>;

function RequestTypeForm({ item, onClose }: { item: ServiceRequestType | null; onClose: () => void }) {
  const [loading, setLoading] = useState(false);
  const { data: serviceTypes } = useFetch(() => serviceTypeService.getAll());
  const { data: depts } = useFetch(() => deptService.getAll());

  const { register, handleSubmit, formState: { errors } } = useForm<FormData>({
    resolver: zodResolver(schema),
    defaultValues: item ?? { DefaultPriorityLevel: 2, IsMandatoryResource: false },
  });

  const onSubmit = async (data: FormData) => {
    setLoading(true);
    try {
      if (item) {
        await requestTypeService.update(item.ServiceRequestTypeID, data);
        toast.success('Request type updated');
      } else {
        await requestTypeService.create(data as Omit<ServiceRequestType, 'ServiceRequestTypeID'>);
        toast.success('Request type created');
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
        <SelectInput label="Service Type" options={(serviceTypes ?? []).map(s => ({ value: s.ServiceTypeID, label: s.ServiceTypeName }))}
          placeholder="Select service type" {...register('ServiceTypeID')} error={errors.ServiceTypeID?.message} required />
        <SelectInput label="Department" options={(depts ?? []).map(d => ({ value: d.ServiceDeptID, label: d.ServiceDeptName }))}
          placeholder="Select department" {...register('ServiceDeptID')} error={errors.ServiceDeptID?.message} required />
        <div className="sm:col-span-2">
          <FormInput label="Request Type Name" {...register('ServiceRequestTypeName')} error={errors.ServiceRequestTypeName?.message} required />
        </div>
        <SelectInput label="Default Priority" options={[1,2,3,4].map(v => ({ value: v, label: PRIORITY_LABELS[v] }))}
          {...register('DefaultPriorityLevel')} error={errors.DefaultPriorityLevel?.message} required />
        <FormInput label="Reminder Days After Assignment" type="number" {...register('ReminderDaysAfterAssignment')} />
        <div className="sm:col-span-2">
          <FormInput label="Description" {...register('Description')} />
        </div>
      </div>
      <label className="flex items-center gap-2.5 cursor-pointer p-3 rounded-lg border border-slate-100 hover:bg-surface-50 w-fit">
        <input type="checkbox" {...register('IsMandatoryResource')} className="w-4 h-4 accent-brand-600" />
        <span className="text-sm text-slate-700">Mandatory Resource</span>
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

export default function ServiceRequestTypePage() {
  const { data, loading, refetch } = useFetch(() => requestTypeService.getAll());
  const list = data ?? [];

  const columns: ColumnDef<ServiceRequestType, unknown>[] = [
    { accessorKey: 'ServiceRequestTypeName', header: 'Request Type',
      cell: ({ getValue }) => <span className="font-medium text-slate-900">{getValue() as string}</span>,
    },
    { accessorKey: 'ServiceTypeName', header: 'Service Type',
      cell: ({ getValue }) => <span className="text-slate-600">{(getValue() as string) || '—'}</span>,
    },
    { accessorKey: 'ServiceDeptName', header: 'Department' },
    { accessorKey: 'DefaultPriorityLevel', header: 'Default Priority',
      cell: ({ getValue }) => {
        const v = getValue() as number;
        return <span className={cn('badge', PRIORITY_COLORS[v])}>{PRIORITY_LABELS[v]}</span>;
      },
    },
    { accessorKey: 'ReminderDaysAfterAssignment', header: 'Reminder Days',
      cell: ({ getValue }) => (getValue() as number) ? `${getValue()} days` : <span className="text-slate-400">—</span>,
    },
    { accessorKey: 'IsMandatoryResource', header: 'Mandatory',
      cell: ({ getValue }) => getValue()
        ? <span className="badge bg-red-100 text-red-700">Yes</span>
        : <span className="badge bg-slate-100 text-slate-500">No</span>,
    },
  ];

  return (
    <MasterPage
      title="Service Request Type"
      description="Configure types of service requests per department"
      data={list}
      loading={loading}
      columns={columns}
      onFetch={refetch}
      onDelete={async (item) => { await requestTypeService.delete(item.ServiceRequestTypeID); }}
      getIdKey={(item) => item.ServiceRequestTypeID}
      renderForm={(item, onClose) => <RequestTypeForm item={item} onClose={onClose} />}
      modalSize="xl"
    />
  );
}
