// components/FileUpload.tsx
'use client';
import { useCallback, useState } from 'react';
import { useDropzone } from 'react-dropzone';
import { Paperclip, X, FileText, Image } from 'lucide-react';
import { cn, formatFileSize } from '@/lib/utils';

interface FileUploadProps {
  value?: File[];
  onChange?: (files: File[]) => void;
  accept?: Record<string, string[]>;
  maxFiles?: number;
  maxSize?: number; // bytes
  label?: string;
}

export default function FileUpload({
  value = [],
  onChange,
  accept = {
    'image/*': ['.png', '.jpg', '.jpeg', '.gif'],
    'application/pdf': ['.pdf'],
    'application/msword': ['.doc'],
    'application/vnd.openxmlformats-officedocument.wordprocessingml.document': ['.docx'],
  },
  maxFiles = 5,
  maxSize = 10 * 1024 * 1024, // 10MB
  label = 'Attachments',
}: FileUploadProps) {
  const [errors, setErrors] = useState<string[]>([]);

  const onDrop = useCallback((acceptedFiles: File[], rejectedFiles: { errors: { message: string }[] }[]) => {
    setErrors([]);
    if (rejectedFiles.length) {
      setErrors(rejectedFiles.flatMap(f => f.errors.map(e => e.message)));
      return;
    }
    const newFiles = [...value, ...acceptedFiles].slice(0, maxFiles);
    onChange?.(newFiles);
  }, [value, onChange, maxFiles]);

  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    onDrop, accept, maxFiles: maxFiles - value.length, maxSize,
  });

  const removeFile = (index: number) => {
    const newFiles = value.filter((_, i) => i !== index);
    onChange?.(newFiles);
  };

  const getFileIcon = (file: File) => {
    if (file.type.startsWith('image/')) return <Image className="w-4 h-4 text-blue-500" />;
    return <FileText className="w-4 h-4 text-slate-400" />;
  };

  return (
    <div className="space-y-2">
      {label && <label className="label">{label}</label>}

      {/* Drop zone */}
      <div
        {...getRootProps()}
        className={cn(
          'border-2 border-dashed rounded-xl p-6 text-center cursor-pointer transition-colors',
          isDragActive
            ? 'border-brand-400 bg-brand-50'
            : 'border-slate-200 hover:border-brand-300 hover:bg-slate-50',
          value.length >= maxFiles && 'opacity-50 cursor-not-allowed'
        )}
      >
        <input {...getInputProps()} />
        <Paperclip className="w-6 h-6 text-slate-400 mx-auto mb-2" />
        <p className="text-sm text-slate-600">
          {isDragActive ? 'Drop files here…' : 'Drag & drop files, or click to browse'}
        </p>
        <p className="text-xs text-slate-400 mt-1">
          Max {maxFiles} files · Up to {formatFileSize(maxSize)} each
        </p>
      </div>

      {/* Errors */}
      {errors.map((e, i) => (
        <p key={i} className="text-xs text-red-500">{e}</p>
      ))}

      {/* File list */}
      {value.length > 0 && (
        <ul className="space-y-2">
          {value.map((file, i) => (
            <li key={i} className="flex items-center gap-3 px-3 py-2 bg-surface-50 rounded-lg border border-slate-100">
              {getFileIcon(file)}
              <div className="flex-1 min-w-0">
                <p className="text-xs font-medium text-slate-700 truncate">{file.name}</p>
                <p className="text-xs text-slate-400">{formatFileSize(file.size)}</p>
              </div>
              <button type="button" onClick={() => removeFile(i)}
                className="text-slate-400 hover:text-red-500 transition-colors flex-shrink-0">
                <X className="w-4 h-4" />
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
