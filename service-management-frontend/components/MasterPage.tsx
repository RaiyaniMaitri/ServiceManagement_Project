// components/MasterPage.tsx
'use client';
import { useState, useCallback } from 'react';
import { ColumnDef } from '@tanstack/react-table';
import { PlusCircle, Pencil, Trash2 } from 'lucide-react';
import Swal from 'sweetalert2';
import toast from 'react-hot-toast';
import DataTable from './DataTable';
import Modal from './Modal';
import { getErrorMessage } from '@/lib/utils';

interface MasterPageProps<T extends { [key: string]: unknown }> {
  title: string;
  description?: string;
  data: T[];
  loading: boolean;
  columns: ColumnDef<T, unknown>[];
  onFetch: () => void;
  onDelete: (item: T) => Promise<void>;
  getIdKey: (item: T) => number | string;
  renderForm: (item: T | null, onClose: () => void) => React.ReactNode;
  modalSize?: 'sm' | 'md' | 'lg' | 'xl';
}

export default function MasterPage<T extends { [key: string]: unknown }>({
  title, description, data, loading, columns, onFetch, onDelete,
  getIdKey, renderForm, modalSize = 'lg',
}: MasterPageProps<T>) {
  const [modalOpen, setModalOpen] = useState(false);
  const [selected, setSelected] = useState<T | null>(null);

  const openCreate = () => { setSelected(null); setModalOpen(true); };
  const openEdit = (item: T) => { setSelected(item); setModalOpen(true); };
  const closeModal = useCallback(() => { setModalOpen(false); setSelected(null); onFetch(); }, [onFetch]);

  const handleDelete = async (item: T) => {
    const result = await Swal.fire({
      title: 'Delete record?',
      text: 'This action cannot be undone.',
      icon: 'warning',
      showCancelButton: true,
      confirmButtonColor: '#ef4444',
      cancelButtonColor: '#94a3b8',
      confirmButtonText: 'Yes, delete',
      cancelButtonText: 'Cancel',
      customClass: { popup: 'rounded-2xl font-sans text-sm' },
    });
    if (!result.isConfirmed) return;
    try {
      await onDelete(item);
      toast.success('Record deleted');
      onFetch();
    } catch (e) {
      toast.error(getErrorMessage(e));
    }
  };

  // Append action column
  const allColumns: ColumnDef<T, unknown>[] = [
    ...columns,
    {
      id: 'actions',
      header: 'Actions',
      cell: ({ row }) => (
        <div className="flex items-center gap-2">
          <button onClick={() => openEdit(row.original)}
            className="p-1.5 text-slate-500 hover:text-brand-600 hover:bg-brand-50 rounded-lg transition-colors">
            <Pencil className="w-3.5 h-3.5" />
          </button>
          <button onClick={() => handleDelete(row.original)}
            className="p-1.5 text-slate-500 hover:text-red-600 hover:bg-red-50 rounded-lg transition-colors">
            <Trash2 className="w-3.5 h-3.5" />
          </button>
        </div>
      ),
    },
  ];

  return (
    <div className="space-y-5 animate-fade-in">
      {/* Page header */}
      <div className="flex items-start justify-between">
        <div>
          <h1 className="text-xl font-bold text-slate-900">{title}</h1>
          {description && <p className="text-sm text-slate-500 mt-0.5">{description}</p>}
        </div>
        <button onClick={openCreate} className="btn-primary">
          <PlusCircle className="w-4 h-4" />
          Add New
        </button>
      </div>

      {/* Table */}
      <div className="card p-0 overflow-hidden">
        <div className="p-4 border-b border-slate-100">
          <DataTable data={data} columns={allColumns} loading={loading} />
        </div>
      </div>

      {/* Modal */}
      <Modal
        open={modalOpen}
        onClose={() => setModalOpen(false)}
        title={selected ? `Edit ${title}` : `Add ${title}`}
        size={modalSize}
      >
        {renderForm(selected, closeModal)}
      </Modal>
    </div>
  );
}
