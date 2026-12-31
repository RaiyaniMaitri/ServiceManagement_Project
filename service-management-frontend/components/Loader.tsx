// components/Loader.tsx
import { cn } from '@/lib/utils';

interface LoaderProps {
  size?: 'sm' | 'md' | 'lg';
  text?: string;
  className?: string;
}

export default function Loader({ size = 'md', text, className }: LoaderProps) {
  const sizes = { sm: 'w-4 h-4', md: 'w-6 h-6', lg: 'w-8 h-8' };
  return (
    <div className={cn('flex items-center gap-2 text-brand-600', className)}>
      <div className={cn('border-2 border-brand-500 border-t-transparent rounded-full animate-spin', sizes[size])} />
      {text && <span className="text-sm text-slate-500">{text}</span>}
    </div>
  );
}

export function SkeletonRow({ cols = 5 }: { cols?: number }) {
  return (
    <tr>
      {Array.from({ length: cols }).map((_, i) => (
        <td key={i} className="px-4 py-3">
          <div className="h-4 bg-slate-200 rounded animate-skeleton" style={{ width: `${60 + Math.random() * 40}%` }} />
        </td>
      ))}
    </tr>
  );
}

export function CardSkeleton() {
  return (
    <div className="card space-y-3">
      <div className="h-4 bg-slate-200 rounded animate-skeleton w-1/3" />
      <div className="h-8 bg-slate-200 rounded animate-skeleton w-1/2" />
      <div className="h-3 bg-slate-200 rounded animate-skeleton w-2/3" />
    </div>
  );
}
