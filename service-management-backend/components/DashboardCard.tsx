import React from "react";
import { LucideIcon } from "lucide-react";

interface DashboardCardProps {
    title: string;
    value: string | number;
    icon: LucideIcon;
    variant?: "default" | "primary" | "warning" | "info" | "success";
    trend?: { value: number; isPositive: boolean };
}

export const DashboardCard = ({ title, value, icon: Icon, variant = "default", trend }: DashboardCardProps) => {
    const variants = {
        default: "bg-white border-gray-200",
        primary: "bg-primary/5 border-primary/20",
        warning: "bg-yellow-50 border-yellow-200",
        info: "bg-blue-50 border-blue-200",
        success: "bg-green-50 border-green-200",
    };

    return (
        <div className={`p-4 rounded-xl border ${variants[variant]} shadow-sm`}>
            <div className="flex justify-between items-start mb-2">
                <Icon className="w-5 h-5 text-gray-400" />
                {trend && (
                    <span className={`text-xs font-bold ${trend.isPositive ? "text-green-600" : "text-red-600"}`}>
                        {trend.isPositive ? "+" : "-"}{trend.value}%
                    </span>
                )}
            </div>
            <div>
                <p className="text-sm font-medium text-gray-500">{title}</p>
                <p className="text-2xl font-bold text-gray-900">{value}</p>
            </div>
        </div>
    );
};
