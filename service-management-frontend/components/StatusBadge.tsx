// components/StatusBadge.tsx
import { cn } from '@/lib/utils';

interface StatusBadgeProps {
  label: string;
  cssClass?: string;
  variant?: 'default' | 'open' | 'closed' | 'inprogress' | 'pending';
}

const variantMap: Record<string, string> = {
  open: 'bg-emerald-100 text-emerald-700',
  closed: 'bg-slate-100 text-slate-600',
  inprogress: 'bg-blue-100 text-blue-700',
  pending: 'bg-amber-100 text-amber-700',
  default: 'bg-purple-100 text-purple-700',
};

export default function StatusBadge({ label, cssClass, variant = 'default' }: StatusBadgeProps) {
  // If a custom cssClass is passed (from DB), use it; else fall back to variant
  const classes = cssClass || variantMap[variant] || variantMap.default;
  return (
    <span className={cn('badge', classes)}>
      <span className="w-1.5 h-1.5 rounded-full bg-current opacity-70 mr-1.5" />
      {label}
    </span>
  );
}
