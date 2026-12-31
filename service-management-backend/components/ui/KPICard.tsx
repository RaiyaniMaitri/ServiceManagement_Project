'use client';

import React from 'react';
import { LucideIcon } from 'lucide-react';
import { cn } from '@/lib/utils';

interface KPICardProps {
    label: string;
    value: string | number;
    icon: LucideIcon;
    trend?: {
        value: string;
        isUp: boolean;
    };
    color: 'blue' | 'amber' | 'emerald' | 'rose' | 'indigo' | 'green';
    className?: string;
}

const colorConfig = {
    blue: { bg: 'bg-blue-50', text: 'text-blue-600', icon: 'bg-blue-600', lightIcon: 'text-blue-600' },
    amber: { bg: 'bg-amber-50', text: 'text-amber-600', icon: 'bg-amber-600', lightIcon: 'text-amber-600' },
    emerald: { bg: 'bg-emerald-50', text: 'text-emerald-600', icon: 'bg-emerald-600', lightIcon: 'text-emerald-600' },
    rose: { bg: 'bg-rose-50', text: 'text-rose-600', icon: 'bg-rose-600', lightIcon: 'text-rose-600' },
    indigo: { bg: 'bg-indigo-50', text: 'text-indigo-600', icon: 'bg-indigo-600', lightIcon: 'text-indigo-600' },
    green: { bg: 'bg-green-50', text: 'text-green-600', icon: 'bg-green-600', lightIcon: 'text-green-600' },
};

export default function KPICard({ label, value, icon: Icon, trend, color, className }: KPICardProps) {
    const config = colorConfig[color];

    return (
        <div className={cn(
            "p-6 rounded-3xl bg-white border border-gray-100 shadow-sm hover:shadow-md transition-all duration-300 group",
            className
        )}>
            <div className="flex justify-between items-start mb-4">
                <div className={cn("p-3 rounded-2xl group-hover:scale-110 transition-transform duration-300", config.bg)}>
                    <Icon className={cn("w-6 h-6", config.lightIcon)} />
                </div>
                {trend && (
                    <span className={cn(
                        "text-xs font-bold px-2 py-1 rounded-lg",
                        trend.isUp ? "bg-emerald-50 text-emerald-600" : "bg-rose-50 text-rose-600"
                    )}>
                        {trend.value}
                    </span>
                )}
            </div>
            <div>
                <p className="text-sm font-semibold text-gray-500 mb-1">{label}</p>
                <h3 className="text-3xl font-black text-gray-900 tracking-tight">{value}</h3>
            </div>
        </div>
    );
}
