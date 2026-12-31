
'use client';

import React from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import {
    Home,
    Settings,
    Users,
    Wrench,
    FileText,
    Plus,
    BarChart3,
    Building,
    Shield,
    CheckCircle,
    X,
    LogOut,
    Menu,
    ChevronRight,
    ClipboardList,
    History
} from 'lucide-react';
import { cn } from '@/lib/utils';
import { useUser } from '@/contexts/UserContext';

export default function Sidebar() {
    const pathname = usePathname();
    const { role, logout, user } = useUser();

    const menuItems = {
        requestor: [
            { id: 'dashboard', icon: Home, label: 'Dashboard', href: '/dashboard/requestor' },
            { id: 'my-requests', icon: FileText, label: 'My Requests', href: '/requests' },
            { id: 'new-request', icon: Plus, label: 'New Request', href: '/requests/new' }
        ],
        technician: [
            { id: 'dashboard', icon: Home, label: 'Dashboard', href: '/dashboard/technician' },
            { id: 'assigned', icon: Wrench, label: 'Assigned', href: '/requests' },
            { id: 'completed', icon: CheckCircle, label: 'Completed', href: '/history' }
        ],
        hod: [
            { id: 'dashboard', icon: Home, label: 'Dashboard', href: '/dashboard/hod' },
            { id: 'department', icon: Building, label: 'Department', href: '/ServiceDept' },
            { id: 'technicians', icon: Users, label: 'Staff Registry', href: '/staff' },
            { id: 'reports', icon: BarChart3, label: 'System Analytics', href: '/reports' }
        ]
    };

    const currentMenu = menuItems[role as keyof typeof menuItems] || [];

    return (
        <aside className="w-72 h-screen sticky top-0 hidden lg:flex flex-col bg-gradient-to-b from-green-900 to-green-950 text-white flex-shrink-0 z-50">
            <div className="flex items-center space-x-3 p-8 border-b border-green-800/50">
                <div className="w-10 h-10 bg-green-500 rounded-xl flex items-center justify-center shadow-lg shadow-green-500/20">
                    <Wrench className="w-6 h-6 text-white" />
                </div>
                <div>
                    <h1 className="text-xl font-black tracking-tight">ServiceHub</h1>
                    <p className="text-[10px] text-green-400 font-bold uppercase tracking-widest leading-none mt-1">Matrix v1.0</p>
                </div>
            </div>

            <nav className="flex-1 p-6 space-y-2 overflow-y-auto custom-scrollbar">
                {currentMenu.map((item) => {
                    const isActive = pathname === item.href;
                    return (
                        <Link
                            key={item.id}
                            href={item.href}
                            className={cn(
                                "group flex items-center justify-between px-4 py-3.5 rounded-xl transition-all duration-300",
                                isActive
                                    ? "bg-green-600 text-white shadow-lg shadow-green-600/20"
                                    : "text-green-300/70 hover:bg-green-800/40 hover:text-white"
                            )}
                        >
                            <div className="flex items-center space-x-3">
                                <item.icon className={cn("w-5 h-5", isActive ? "text-white" : "text-green-500/50 group-hover:text-green-400")} />
                                <span className="font-bold text-sm tracking-tight">{item.label}</span>
                            </div>
                            {isActive && <ChevronRight className="w-4 h-4 opacity-50" />}
                        </Link>
                    );
                })}
            </nav>

            <div className="p-6 border-t border-green-800/50">
                <div className="flex items-center space-x-3 p-4 rounded-2xl bg-black/10 backdrop-blur-sm border border-white/5 mb-4 group cursor-pointer hover:bg-black/20 transition-all">
                    <div className="w-10 h-10 rounded-full bg-green-500 flex items-center justify-center text-xs font-black shadow-lg shadow-green-500/10">
                        {user?.name?.substring(0, 2).toUpperCase() || 'OP'}
                    </div>
                    <div className="flex-1 min-w-0">
                        <p className="font-bold text-sm truncate">{user?.name || 'Operator'}</p>
                        <p className="text-[10px] text-green-400 font-black uppercase tracking-tighter opacity-70">{role}</p>
                    </div>
                </div>

                <button
                    onClick={logout}
                    className="w-full flex items-center justify-center space-x-2 px-4 py-3.5 bg-green-800/30 hover:bg-rose-500/10 hover:text-rose-400 rounded-xl text-green-300 font-bold text-xs uppercase tracking-widest transition-all duration-300 border border-green-700/20 hover:border-rose-500/30"
                >
                    <LogOut className="w-4 h-4" />
                    <span>Terminate Session</span>
                </button>
            </div>
        </aside>
    );
}
