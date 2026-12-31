// components/StatCard.tsx
import { cn } from '@/lib/utils';
import { LucideIcon } from 'lucide-react';

interface StatCardProps {
  title: string;
  value: string | number;
  subtitle?: string;
  icon: LucideIcon;
  color?: 'indigo' | 'emerald' | 'amber' | 'red' | 'blue';
  trend?: { value: number; label: string };
}

const colorMap = {
  indigo: { bg: 'bg-brand-50', icon: 'bg-brand-100 text-brand-600', value: 'text-brand-700' },
  emerald: { bg: 'bg-emerald-50', icon: 'bg-emerald-100 text-emerald-600', value: 'text-emerald-700' },
  amber: { bg: 'bg-amber-50', icon: 'bg-amber-100 text-amber-600', value: 'text-amber-700' },
  red: { bg: 'bg-red-50', icon: 'bg-red-100 text-red-600', value: 'text-red-700' },
  blue: { bg: 'bg-blue-50', icon: 'bg-blue-100 text-blue-600', value: 'text-blue-700' },
};

export default function StatCard({ title, value, subtitle, icon: Icon, color = 'indigo', trend }: StatCardProps) {
  const c = colorMap[color];
  return (
    <div className={cn('card flex items-start gap-4 hover:shadow-card-hover transition-shadow', c.bg)}>
      <div className={cn('p-2.5 rounded-xl flex-shrink-0', c.icon)}>
        <Icon className="w-5 h-5" />
      </div>
      <div className="flex-1 min-w-0">
        <p className="text-sm text-slate-500 font-medium">{title}</p>
        <p className={cn('text-3xl font-bold mt-0.5', c.value)}>{value}</p>
        {subtitle && <p className="text-xs text-slate-400 mt-1">{subtitle}</p>}
        {trend && (
          <div className={cn('flex items-center gap-1 mt-2 text-xs font-medium', trend.value >= 0 ? 'text-emerald-600' : 'text-red-500')}>
            <span>{trend.value >= 0 ? '↑' : '↓'} {Math.abs(trend.value)}%</span>
            <span className="text-slate-400 font-normal">{trend.label}</span>
          </div>
        )}
      </div>
    </div>
  );
}
