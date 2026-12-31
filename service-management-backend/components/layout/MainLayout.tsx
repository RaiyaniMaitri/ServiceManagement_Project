'use client';

import React from 'react';
import Sidebar from './Sidebar';
import Navbar from './Navbar';

export default function MainLayout({ children }: { children: React.ReactNode }) {
    return (
        <div className="flex min-h-screen bg-[#fcfdfc]">
            <Sidebar />
            <div className="flex-1 flex flex-col min-w-0 overflow-hidden relative">
                {/* Green Visual Accent */}
                <div className="absolute top-0 right-0 w-[40%] h-[60%] bg-green-500/5 blur-[120px] pointer-events-none" />

                <Navbar />
                <main className="flex-1 overflow-y-auto px-8 py-10 md:px-16 md:py-16 relative">
                    <div className="max-w-[1400px] mx-auto space-y-16 animate-in fade-in slide-in-from-bottom-6 duration-1000 ease-out">
                        {children}
                    </div>
                </main>
            </div>
        </div>
    );
}
