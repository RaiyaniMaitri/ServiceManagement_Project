"use client";

import React from "react";
import { 
  LayoutDashboard, 
  ClipboardList, 
  Calendar, 
  BarChart3, 
  Users, 
  Settings, 
  HelpCircle, 
  LogOut,
  Smartphone
} from "lucide-react";

const SidebarItem = ({ icon: Icon, label, badge, active = false }: { icon: any, label: string, badge?: number, active?: boolean }) => (
  <div className={`flex items-center justify-between p-3 rounded-xl cursor-pointer transition-all ${active ? 'bg-emerald-800 text-white shadow-lg' : 'text-gray-500 hover:bg-gray-100'}`}>
    <div className="flex items-center gap-3">
      <Icon size={20} />
      <span className="font-medium">{label}</span>
    </div>
    {badge && (
      <span className="bg-emerald-900 text-white text-[10px] px-1.5 py-0.5 rounded-md">
        {badge}+
      </span>
    )}
  </div>
);

export const Sidebar = () => {
  return (
    <div className="w-64 h-full bg-white border-r border-gray-100 flex flex-col p-6 gap-8">
      {/* Logo */}
      <div className="flex items-center gap-2 px-2">
        <div className="w-8 h-8 bg-emerald-700 rounded-lg flex items-center justify-center">
          <div className="w-4 h-4 border-2 border-white rounded-full border-t-transparent animate-spin-slow" />
        </div>
        <span className="text-xl font-bold text-gray-800 tracking-tight">Donezo</span>
      </div>

      {/* Menu Sections */}
      <div className="flex flex-col gap-6 overflow-y-auto flex-1">
        <div>
          <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest px-3 mb-3">Menu</p>
          <div className="space-y-1">
            <SidebarItem icon={LayoutDashboard} label="Dashboard" active />
            <SidebarItem icon={ClipboardList} label="Tasks" badge={12} />
            <SidebarItem icon={Calendar} label="Calendar" />
            <SidebarItem icon={BarChart3} label="Analytics" />
            <SidebarItem icon={Users} label="Team" />
          </div>
        </div>

        <div>
          <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest px-3 mb-3">General</p>
          <div className="space-y-1">
            <SidebarItem icon={Settings} label="Settings" />
            <SidebarItem icon={HelpCircle} label="Help" />
            <SidebarItem icon={LogOut} label="Logout" />
          </div>
        </div>
      </div>

      {/* Download App Card */}
      <div className="bg-[#0b1c14] rounded-2xl p-4 relative overflow-hidden group">
        <div className="relative z-10">
          <div className="w-8 h-8 bg-white/10 rounded-lg flex items-center justify-center mb-3">
            <Smartphone className="text-white" size={18} />
          </div>
          <h4 className="text-white font-semibold text-sm mb-1 leading-tight">Download our<br />Mobile App</h4>
          <p className="text-gray-400 text-[10px] mb-3">Get easy in another way</p>
          <button className="w-full bg-emerald-800 hover:bg-emerald-700 text-white text-[11px] font-medium py-2 rounded-lg transition-colors">
            Download
          </button>
        </div>
        {/* Decorative elements */}
        <div className="absolute top-0 right-0 -mr-4 -mt-4 w-24 h-24 bg-emerald-600/10 rounded-full blur-2xl group-hover:bg-emerald-600/20 transition-all"></div>
        <div className="absolute bottom-0 left-0 w-full h-1/2 bg-gradient-to-t from-emerald-900/40 to-transparent"></div>
      </div>
    </div>
  );
};
