// components/SelectInput.tsx
'use client';
import { forwardRef } from 'react';
import { cn } from '@/lib/utils';

interface Option { value: string | number; label: string; }

interface SelectInputProps extends React.SelectHTMLAttributes<HTMLSelectElement> {
  label?: string;
  error?: string;
  options: Option[];
  placeholder?: string;
}

const SelectInput = forwardRef<HTMLSelectElement, SelectInputProps>(
  ({ label, error, options, placeholder, className, ...props }, ref) => (
    <div className="space-y-1">
      {label && <label className="label">{label}{props.required && <span className="text-red-500 ml-1">*</span>}</label>}
      <select ref={ref} className={cn('input', error && 'border-red-300 focus:ring-red-400', className)} {...props}>
        {placeholder && <option value="">{placeholder}</option>}
        {options.map(o => <option key={o.value} value={o.value}>{o.label}</option>)}
      </select>
      {error && <p className="text-xs text-red-500">{error}</p>}
    </div>
  )
);
SelectInput.displayName = 'SelectInput';
export { SelectInput };
