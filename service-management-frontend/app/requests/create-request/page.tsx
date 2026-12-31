// app/requests/create-request/page.tsx - REPLACED
'use client';
import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { useRouter } from 'next/navigation';
import { Loader2, ArrowLeft } from 'lucide-react';
import Link from 'next/link';
import toast from 'react-hot-toast';
import { FormInput } from '@/components/FormInput';
import { SelectInput } from '@/components/SelectInput';
import FileUpload from '@/components/FileUpload';
import { useFetch } from '@/hooks/useFetch';
import { serviceTypeService, requestTypeService } from '@/services/masterService';
import { serviceRequestService } from '@/services/serviceRequestService';
import { getErrorMessage } from '@/lib/utils';
import { PRIORITY_LABELS } from '@/types/service';

const schema = z.object({
  ServiceTypeID: z.coerce.number().min(1, 'Please select a service type'),
  ServiceRequestTypeID: z.coerce.number().min(1, 'Please select a request type'),
  Title: z.string().min(3, 'Title must be at least 3 characters'),
  Description: z.string().min(10, 'Description must be at least 10 characters'),
  PriorityLevel: z.coerce.number().min(1).max(4),
});
type FormData = z.infer<typeof schema>;

export default function CreateRequestPage() {
  const router = useRouter();
  const [submitting, setSubmitting] = useState(false);
  const [files, setFiles] = useState<File[]>([]);

  const { data: serviceTypes } = useFetch(() => serviceTypeService.getAll());
  const { data: allRequestTypes } = useFetch(() => requestTypeService.getAll());

  const { register, handleSubmit, watch, setValue, formState: { errors } } = useForm<FormData>({
    resolver: zodResolver(schema),
    defaultValues: { PriorityLevel: 2 },
  });

  const watchedServiceType = watch('ServiceTypeID');
  const filteredRequestTypes = (allRequestTypes ?? []).filter(
    rt => !watchedServiceType || rt.ServiceTypeID === Number(watchedServiceType)
  );

  const onSubmit = async (data: FormData) => {
    setSubmitting(true);
    try {
      await serviceRequestService.create({ ...data, Attachments: files });
      toast.success('Service request created successfully!');
      router.push('/requests/request-list');
    } catch (e) {
      toast.error(getErrorMessage(e));
    } finally {
      setSubmitting(false);
    }
  };

  const priorityOptions = [1, 2, 3, 4].map(v => ({ value: v, label: PRIORITY_LABELS[v] }));
  const serviceTypeOptions = (serviceTypes ?? []).map(s => ({ value: s.ServiceTypeID, label: s.ServiceTypeName }));
  const requestTypeOptions = filteredRequestTypes.map(r => ({ value: r.ServiceRequestTypeID, label: r.ServiceRequestTypeName }));

  return (
    <div className="max-w-2xl mx-auto space-y-6 animate-fade-in">
      <div className="flex items-center gap-4">
        <Link href="/requests/request-list"
          className="p-2 text-slate-500 hover:text-slate-900 hover:bg-slate-100 rounded-lg transition-colors">
          <ArrowLeft className="w-4 h-4" />
        </Link>
        <div>
          <h1 className="text-xl font-bold text-slate-900">Create Service Request</h1>
          <p className="text-sm text-slate-500 mt-0.5">Submit a new request to the service desk</p>
        </div>
      </div>

      <div className="card">
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
          <div>
            <h2 className="text-sm font-semibold text-slate-900 mb-4 pb-2 border-b border-slate-100">Service Classification</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <SelectInput label="Service Type" options={serviceTypeOptions} placeholder="Select service type"
                {...register('ServiceTypeID', { onChange: () => setValue('ServiceRequestTypeID', 0) })}
                error={errors.ServiceTypeID?.message} required />
              <SelectInput label="Request Type" options={requestTypeOptions} placeholder="Select request type"
                {...register('ServiceRequestTypeID')} error={errors.ServiceRequestTypeID?.message}
                required disabled={!watchedServiceType} />
            </div>
          </div>

          <div>
            <h2 className="text-sm font-semibold text-slate-900 mb-4 pb-2 border-b border-slate-100">Request Details</h2>
            <div className="space-y-4">
              <FormInput label="Title" {...register('Title')} error={errors.Title?.message}
                placeholder="Brief summary of your request" required />
              <div className="space-y-1">
                <label className="label">Description <span className="text-red-500">*</span></label>
                <textarea {...register('Description')} rows={5}
                  placeholder="Describe your issue or request in detail…"
                  className="input resize-none" />
                {errors.Description && <p className="text-xs text-red-500">{errors.Description.message}</p>}
              </div>
              <div className="w-48">
                <SelectInput label="Priority Level" options={priorityOptions}
                  {...register('PriorityLevel')} error={errors.PriorityLevel?.message} required />
              </div>
            </div>
          </div>

          <div>
            <h2 className="text-sm font-semibold text-slate-900 mb-4 pb-2 border-b border-slate-100">Attachments</h2>
            <FileUpload value={files} onChange={setFiles} label="" />
          </div>

          <div className="flex items-center justify-end gap-3 pt-2 border-t border-slate-100">
            <Link href="/requests/request-list" className="btn-secondary">Cancel</Link>
            <button type="submit" disabled={submitting} className="btn-primary">
              {submitting && <Loader2 className="w-4 h-4 animate-spin" />}
              {submitting ? 'Submitting…' : 'Submit Request'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
