'use client';

import React, { useState } from 'react';
import { usePathname } from 'next/navigation';
import { Bell, Search, User, Settings, LogOut, ChevronDown, UserCog, UserCircle, Briefcase, Command } from 'lucide-react';
import { cn } from '@/lib/utils';
import { useUser } from '@/contexts/UserContext';

export default function Navbar() {
    const [showUserMenu, setShowUserMenu] = useState(false);
    const pathname = usePathname();
    const { role: userRole } = useUser();

    // Determine active role: Prefer context, fallback to path-based inference
    const activeRole = userRole || (
        pathname.includes('/dashboard/hod') ? 'hod' :
            pathname.includes('/dashboard/technician') ? 'technician' :
                pathname.includes('/dashboard/requestor') ? 'requestor' : null
    );

    // Determine role details based on activeRole
    const getRoleDetails = () => {
        if (activeRole === 'hod') {
            return {
                label: 'HOD - System Admin',
                initials: 'JD',
                name: 'John Doe',
                email: 'john.doe@enterprise.com',
                color: 'from-blue-600 to-indigo-600',
                icon: UserCog
            };
        }
        if (activeRole === 'technician') {
            return {
                label: 'Senior Technician',
                initials: 'MS',
                name: 'Mike Smith',
                email: 'mike.smith@enterprise.com',
                color: 'from-indigo-500 to-purple-600',
                icon: Briefcase
            };
        }
        if (activeRole === 'requestor') {
            return {
                label: 'Operations Staff',
                initials: 'AS',
                name: 'Alice Song',
                email: 'alice.song@enterprise.com',
                color: 'from-blue-500 to-emerald-500',
                icon: UserCircle
            };
        }
        return {
            label: 'Guest Access',
            initials: 'G',
            name: 'Guest',
            email: 'guest@example.com',
            color: 'from-gray-600 to-gray-700',
            icon: User
        };
    };

    const role = getRoleDetails();

    return (
        <header className="h-20 bg-white border-b border-gray-100 flex items-center justify-between px-8 sticky top-0 z-50 backdrop-blur-md bg-white/80">
            <div className="flex-1 max-w-2xl">
                <div className="relative group">
                    <div className="absolute left-4 top-1/2 -translate-y-1/2 flex items-center gap-2 pointer-events-none">
                        <Search className="w-4 h-4 text-gray-400 group-focus-within:text-blue-600 transition-colors" />
                    </div>
                    <input
                        type="text"
                        placeholder="Search Ticket No (REQ-001), Staff, or Master data..."
                        className="w-full bg-gray-50 border border-transparent rounded-2xl py-2.5 pl-11 pr-20 text-sm focus:ring-4 focus:ring-blue-500/5 focus:bg-white focus:border-blue-200 transition-all outline-none font-medium placeholder:text-gray-400 placeholder:font-normal"
                    />
                    <div className="absolute right-3 top-1/2 -translate-y-1/2 hidden lg:flex items-center gap-1.5 px-2 py-1 bg-white border border-gray-200 rounded-lg shadow-sm pointer-events-none">
                        <Command className="w-3 h-3 text-gray-400" />
                        <span className="text-[10px] font-black text-gray-400 tracking-tighter uppercase">K</span>
                    </div>
                </div>
            </div>

            <div className="flex items-center gap-6">
                <div className="flex items-center gap-2">
                    <button className="relative p-2.5 bg-gray-50 rounded-xl hover:bg-gray-100 transition-all group active:scale-90 border border-transparent hover:border-gray-200">
                        <Bell className="w-5 h-5 text-gray-500 group-hover:text-blue-600 transition-colors" />
                        <span className="absolute top-2.5 right-2.5 w-2 h-2 bg-rose-500 border-2 border-white rounded-full"></span>
                    </button>

                    {/* Role-specific status indicator */}
                    <div className="hidden sm:flex flex-col items-end mr-2">
                        <div className="flex items-center gap-1.5">
                            <div className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
                            <span className="text-[10px] font-black text-emerald-600 uppercase tracking-widest">Active</span>
                        </div>
                        <span className="text-[10px] font-bold text-gray-400">{activeRole === 'hod' ? 'Node-01' : 'Desk-04'}</span>
                    </div>
                </div>

                <div className="h-8 w-[1px] bg-gray-200 mx-1"></div>

                <div className="relative">
                    <button
                        onClick={() => setShowUserMenu(!showUserMenu)}
                        className="flex items-center gap-3 p-1 rounded-2xl hover:bg-gray-50 transition-all border border-transparent hover:border-gray-100 group"
                    >
                        <div className={cn("w-10 h-10 rounded-xl bg-gradient-to-tr flex items-center justify-center text-white font-black text-sm shadow-xl transition-transform group-hover:scale-105 group-active:scale-95", role.color)}>
                            {role.initials}
                        </div>
                        <div className="text-left hidden md:block pr-2">
                            <p className="text-sm font-black text-gray-900 leading-none">{role.name}</p>
                            <p className="text-[10px] font-black text-gray-400 mt-1.5 uppercase tracking-widest leading-none">{role.label}</p>
                        </div>
                        <ChevronDown className={cn("w-4 h-4 text-gray-400 transition-transform mr-1", showUserMenu && "rotate-180")} />
                    </button>

                    {showUserMenu && (
                        <div className="absolute right-0 mt-3 w-64 bg-white rounded-[1.5rem] shadow-2xl shadow-blue-500/10 border border-gray-100 p-2 transform origin-top-right transition-all animate-in fade-in zoom-in duration-200 z-[60]">
                            <div className="px-4 py-4 border-b border-gray-50 bg-gray-50/50 rounded-t-xl mb-1">
                                <div className="flex items-center gap-3 mb-2">
                                    <div className={cn("w-8 h-8 rounded-lg bg-gradient-to-tr flex items-center justify-center text-white font-bold text-xs", role.color)}>
                                        {role.initials}
                                    </div>
                                    <div>
                                        <p className="text-sm font-black text-gray-900 leading-none mb-1">{role.name}</p>
                                        <div className="flex items-center gap-1.5">
                                            <role.icon className="w-3 h-3 text-blue-600" />
                                            <p className="text-[10px] font-bold text-gray-500 uppercase tracking-tighter tracking-widest leading-none">{activeRole}</p>
                                        </div>
                                    </div>
                                </div>
                                <p className="text-xs text-gray-400 font-medium overflow-hidden text-ellipsis">{role.email}</p>
                            </div>

                            <div className="py-1">
                                <button className="w-full flex items-center justify-between px-3 py-2.5 text-xs font-bold text-gray-600 hover:bg-blue-50 hover:text-blue-600 rounded-xl transition-all group">
                                    <div className="flex items-center gap-3">
                                        <User className="w-4 h-4" />
                                        <span>User Profile</span>
                                    </div>
                                    <div className="text-[9px] px-1.5 py-0.5 bg-gray-100 rounded group-hover:bg-blue-100 font-black">EDIT</div>
                                </button>
                                <button className="w-full flex items-center gap-3 px-3 py-2.5 text-xs font-bold text-gray-600 hover:bg-blue-50 hover:text-blue-600 rounded-xl transition-all">
                                    <Settings className="w-4 h-4" />
                                    <span>Workspace Settings</span>
                                </button>
                            </div>

                            <div className="pt-2 border-t border-gray-50 mt-1">
                                <button className="w-full flex items-center gap-3 px-3 py-2.5 text-xs font-black text-rose-600 hover:bg-rose-50 rounded-xl transition-all uppercase tracking-widest">
                                    <LogOut className="w-4 h-4" />
                                    <span>Sign Out System</span>
                                </button>
                            </div>
                        </div>
                    )}
                </div>
            </div>
        </header>
    );
}
