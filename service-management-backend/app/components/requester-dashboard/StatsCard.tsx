import React from "react";
import { ArrowUpRight } from "lucide-react";

interface StatsCardProps {
    title: string;
    value: string | number;
    trend?: string;
    variant?: 'primary' | 'secondary';
    icon?: React.ReactNode;
}

export const StatsCard = ({ title, value, trend, variant = 'secondary', icon }: StatsCardProps) => {
    const isPrimary = variant === 'primary';

    return (
        <div className={`p-5 rounded-[24px] flex flex-col justify-between h-44 shadow-sm transition-transform hover:scale-[1.02] cursor-default border ${isPrimary
                ? 'bg-emerald-800 text-white border-emerald-700'
                : 'bg-white text-gray-800 border-gray-100'
            }`}>
            <div className="flex justify-between items-start">
                <h3 className={`text-sm font-medium ${isPrimary ? 'text-emerald-50/70' : 'text-gray-500'}`}>
                    {title}
                </h3>
                <div className={`w-8 h-8 rounded-full flex items-center justify-center border ${isPrimary ? 'border-white/20 text-white' : 'border-gray-100 text-gray-400'
                    }`}>
                    <ArrowUpRight size={16} />
                </div>
            </div>

            <div>
                <div className="text-4xl font-bold mb-3">{value}</div>
                {trend && (
                    <div className="flex items-center gap-1.5">
                        <div className={`w-4 h-4 rounded-md flex items-center justify-center ${isPrimary ? 'bg-black/20 text-white' : 'bg-gray-100 text-gray-600'
                            }`}>
                            <span className="text-[10px] font-bold">↗</span>
                        </div>
                        <span className={`text-[11px] ${isPrimary ? 'text-emerald-50/60' : 'text-gray-400'}`}>
                            {trend}
                        </span>
                    </div>
                )}
            </div>
        </div>
    );
};
