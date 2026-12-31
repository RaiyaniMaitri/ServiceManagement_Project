'use client';

import React from 'react';
import { cn } from '@/lib/utils';

type StatusType = 'open' | 'pending' | 'resolved' | 'closed';

interface StatusBadgeProps {
    status: StatusType | string;
    className?: string;
}

const statusConfig: Record<string, { label: string; bg: string; text: string; dot: string }> = {
    open: { label: 'Open', bg: 'bg-blue-50', text: 'text-blue-700', dot: 'bg-blue-600' },
    pending: { label: 'Pending', bg: 'bg-amber-50', text: 'text-amber-700', dot: 'bg-amber-500' },
    resolved: { label: 'Resolved', bg: 'bg-emerald-50', text: 'text-emerald-700', dot: 'bg-emerald-600' },
    closed: { label: 'Closed', bg: 'bg-gray-100', text: 'text-gray-600', dot: 'bg-gray-500' },
};

export default function StatusBadge({ status, className }: StatusBadgeProps) {
    const config = statusConfig[status.toLowerCase()] || statusConfig.open;

    return (
        <span className={cn(
            "inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold transition-all",
            config.bg,
            config.text,
            className
        )}>
            <span className={cn("w-1.5 h-1.5 rounded-full animate-pulse", config.dot)} />
            {config.label}
        </span>
    );
}
