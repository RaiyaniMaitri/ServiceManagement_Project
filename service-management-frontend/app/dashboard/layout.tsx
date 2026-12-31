// app/dashboard/layout.tsx
'use client';
import { useState, useEffect } from 'react';
import { useRouter, usePathname } from 'next/navigation';
import Link from 'next/link';
import {
  Wrench, LayoutDashboard, ClipboardList, PlusCircle, Settings,
  ChevronDown, Menu, X, LogOut, Bell, User,
  Database, Building2, Users, Tag, FileText, UserCheck,
  ChevronRight,
} from 'lucide-react';
import { cn } from '@/lib/utils';
import { useAuth } from '@/hooks/useAuth';

interface NavItem {
  label: string;
  href?: string;
  icon: React.ReactNode;
  roles?: string[];
  children?: { label: string; href: string; roles?: string[] }[];
}

const NAV: NavItem[] = [
  {
    label: 'Dashboard',
    icon: <LayoutDashboard className="w-4 h-4" />,
    children: [
      { label: 'Requestor', href: '/dashboard/requestor', roles: ['requestor', 'admin'] },
      { label: 'Technician', href: '/dashboard/technician', roles: ['technician', 'admin'] },
      { label: 'HOD', href: '/dashboard/hod', roles: ['hod', 'admin'] },
    ],
  },
  {
    label: 'Requests',
    icon: <ClipboardList className="w-4 h-4" />,
    children: [
      { label: 'Request List', href: '/requests/request-list' },
      { label: 'Create Request', href: '/requests/create-request', roles: ['requestor', 'admin'] },
    ],
  },
  {
    label: 'Masters',
    icon: <Database className="w-4 h-4" />,
    roles: ['hod', 'admin'],
    children: [
      { label: 'Request Status', href: '/masters/service-request-status' },
      { label: 'Department', href: '/masters/service-department' },
      { label: 'Dept. Persons', href: '/masters/service-department-person' },
      { label: 'Service Type', href: '/masters/service-type' },
      { label: 'Request Type', href: '/masters/service-request-type' },
      { label: 'Type Wise Person', href: '/masters/service-request-type-wise-person' },
    ],
  },
];

export default function DashboardLayout({ children }: { children: React.ReactNode }) {
  const { user, logout, loading } = useAuth();
  const pathname = usePathname();
  const router = useRouter();
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [mobileSidebarOpen, setMobileSidebarOpen] = useState(false);
  const [expandedGroups, setExpandedGroups] = useState<string[]>(['Dashboard', 'Requests']);

  useEffect(() => {
    if (!loading && !user) router.push('/auth/login');
  }, [user, loading, router]);

  const toggleGroup = (label: string) => {
    setExpandedGroups(prev =>
      prev.includes(label) ? prev.filter(g => g !== label) : [...prev, label]
    );
  };

  const isActive = (href: string) => pathname === href || pathname.startsWith(href + '/');

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-surface-50">
        <div className="flex items-center gap-3 text-brand-600">
          <div className="w-6 h-6 border-2 border-brand-600 border-t-transparent rounded-full animate-spin" />
          <span className="text-sm font-medium">Loading…</span>
        </div>
      </div>
    );
  }

  const SidebarContent = () => (
    <div className="flex flex-col h-full">
      {/* Logo */}
      <div className="flex items-center gap-3 px-5 py-5 border-b border-white/10">
        <div className="w-8 h-8 bg-brand-500 rounded-lg flex items-center justify-center flex-shrink-0">
          <Wrench className="w-4 h-4 text-white" />
        </div>
        {sidebarOpen && (
          <div className="overflow-hidden">
            <p className="text-white font-semibold text-sm leading-tight">ServiceDesk</p>
            <p className="text-white/40 text-xs">Management Portal</p>
          </div>
        )}
      </div>

      {/* Nav */}
      <nav className="flex-1 overflow-y-auto py-4 px-3 space-y-1">
        {NAV.map((item) => {
          // Role filtering at group level
          if (item.roles && user && !item.roles.includes(user.Role)) return null;
          const isExpanded = expandedGroups.includes(item.label);

          if (item.children) {
            const visibleChildren = item.children.filter(
              c => !c.roles || !user || c.roles.includes(user.Role)
            );
            if (!visibleChildren.length) return null;

            return (
              <div key={item.label}>
                <button
                  onClick={() => toggleGroup(item.label)}
                  className={cn(
                    'w-full flex items-center gap-3 px-3 py-2 rounded-lg text-sm transition-colors',
                    'text-white/60 hover:text-white hover:bg-white/10',
                    isExpanded && 'text-white'
                  )}
                >
                  {item.icon}
                  {sidebarOpen && (
                    <>
                      <span className="flex-1 text-left font-medium">{item.label}</span>
                      <ChevronDown className={cn('w-3.5 h-3.5 transition-transform', isExpanded && 'rotate-180')} />
                    </>
                  )}
                </button>
                {isExpanded && sidebarOpen && (
                  <div className="ml-4 mt-1 space-y-0.5 border-l border-white/10 pl-3">
                    {visibleChildren.map(child => (
                      <Link
                        key={child.href}
                        href={child.href}
                        onClick={() => setMobileSidebarOpen(false)}
                        className={cn(
                          'flex items-center gap-2 px-3 py-1.5 rounded-lg text-sm transition-colors',
                          isActive(child.href)
                            ? 'bg-brand-500 text-white font-medium'
                            : 'text-white/60 hover:text-white hover:bg-white/10'
                        )}
                      >
                        <ChevronRight className="w-3 h-3" />
                        {child.label}
                      </Link>
                    ))}
                  </div>
                )}
              </div>
            );
          }

          return (
            <Link
              key={item.href}
              href={item.href!}
              className={cn(
                'flex items-center gap-3 px-3 py-2 rounded-lg text-sm transition-colors',
                isActive(item.href!)
                  ? 'bg-brand-500 text-white font-medium'
                  : 'text-white/60 hover:text-white hover:bg-white/10'
              )}
            >
              {item.icon}
              {sidebarOpen && <span>{item.label}</span>}
            </Link>
          );
        })}
      </nav>

      {/* User Footer */}
      <div className="border-t border-white/10 p-3">
        <div className={cn('flex items-center gap-3 px-2 py-2', !sidebarOpen && 'justify-center')}>
          <div className="w-8 h-8 bg-brand-500/30 rounded-full flex items-center justify-center flex-shrink-0">
            <User className="w-4 h-4 text-brand-300" />
          </div>
          {sidebarOpen && (
            <div className="flex-1 min-w-0">
              <p className="text-white text-xs font-medium truncate">{user?.FullName}</p>
              <p className="text-white/40 text-xs capitalize">{user?.Role}</p>
            </div>
          )}
          {sidebarOpen && (
            <button onClick={logout} className="text-white/40 hover:text-red-400 transition-colors" title="Logout">
              <LogOut className="w-4 h-4" />
            </button>
          )}
        </div>
      </div>
    </div>
  );

  return (
    <div className="flex h-screen overflow-hidden bg-surface-50">
      {/* Desktop Sidebar */}
      <aside className={cn(
        'hidden lg:flex flex-col bg-sidebar flex-shrink-0 transition-all duration-300',
        sidebarOpen ? 'w-60' : 'w-16'
      )}>
        <SidebarContent />
      </aside>

      {/* Mobile Sidebar Overlay */}
      {mobileSidebarOpen && (
        <div className="lg:hidden fixed inset-0 z-50 flex">
          <div className="fixed inset-0 bg-black/50" onClick={() => setMobileSidebarOpen(false)} />
          <div className="relative w-60 bg-sidebar flex flex-col h-full">
            <SidebarContent />
          </div>
        </div>
      )}

      {/* Main content */}
      <div className="flex-1 flex flex-col overflow-hidden">
        {/* Topbar */}
        <header className="bg-white border-b border-slate-100 flex items-center justify-between px-4 py-3 flex-shrink-0 shadow-card">
          <div className="flex items-center gap-3">
            <button
              onClick={() => { setSidebarOpen(!sidebarOpen); setMobileSidebarOpen(!mobileSidebarOpen); }}
              className="p-1.5 text-slate-500 hover:text-slate-900 hover:bg-slate-100 rounded-lg transition-colors"
            >
              <Menu className="w-5 h-5" />
            </button>
            <div>
              <h2 className="text-sm font-semibold text-slate-900 capitalize">
                {pathname.split('/').filter(Boolean).slice(-1)[0]?.replace(/-/g, ' ') || 'Dashboard'}
              </h2>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <button className="p-1.5 text-slate-500 hover:text-slate-900 hover:bg-slate-100 rounded-lg transition-colors relative">
              <Bell className="w-5 h-5" />
              <span className="absolute top-1 right-1 w-2 h-2 bg-red-500 rounded-full" />
            </button>
            <div className="flex items-center gap-2 ml-1 px-3 py-1.5 bg-surface-50 rounded-lg">
              <div className="w-7 h-7 bg-brand-100 rounded-full flex items-center justify-center">
                <User className="w-3.5 h-3.5 text-brand-600" />
              </div>
              <div className="hidden sm:block">
                <p className="text-xs font-medium text-slate-900">{user?.FullName}</p>
                <p className="text-xs text-slate-500 capitalize">{user?.Role}</p>
              </div>
            </div>
          </div>
        </header>

        {/* Page Content */}
        <main className="flex-1 overflow-y-auto p-6">
          {children}
        </main>
      </div>
    </div>
  );
}
