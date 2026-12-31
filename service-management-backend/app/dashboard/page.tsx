'use client';

import { useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { useUser } from '@/contexts/UserContext';
import { RefreshCw } from 'lucide-react';

export default function DashboardPage() {
    const { role } = useUser();
    const router = useRouter();

    useEffect(() => {
        if (role) {
            router.replace(`/dashboard/${role}`);
        }
    }, [role, router]);

    return (
        <div className="min-h-screen flex flex-col items-center justify-center gap-4 bg-gray-50">
            <RefreshCw className="w-10 h-10 text-blue-600 animate-spin" />
            <p className="text-xs font-black text-gray-400 uppercase tracking-widest">Redirecting to your workspace...</p>
        </div>
    );
}
