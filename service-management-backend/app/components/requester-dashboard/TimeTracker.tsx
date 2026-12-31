"use client";

import React from "react";
import { Pause, Square } from "lucide-react";

export const TimeTracker = () => {
    return (
        <div className="rounded-[24px] overflow-hidden relative h-full min-h-[160px] group shadow-sm">
            {/* Background with abstract wave pattern as seen in image */}
            <div className="absolute inset-0 bg-[#082a1d]">
                <div className="absolute inset-0 opacity-40 bg-[url('https://www.transparenttextures.com/patterns/dark-matter.png')]"></div>
                {/* Simple SVG wave abstraction */}
                <svg className="absolute bottom-0 left-0 w-full h-full text-emerald-900 opacity-20" viewBox="0 0 1440 320" preserveAspectRatio="none">
                    <path fill="currentColor" d="M0,192L48,197.3C96,203,192,213,288,202.7C384,192,480,160,576,144C672,128,768,128,864,154.7C960,181,1056,235,1152,245.3C1248,256,1344,224,1392,208L1440,192V320H1392C1344,320,1248,320,1152,320C1056,320,960,320,864,320C768,320,672,320,576,320C480,320,384,320,288,320C192,320,96,320,48,320H0Z"></path>
                </svg>
            </div>

            <div className="relative z-10 p-6 flex flex-col items-center justify-between h-full">
                <h3 className="text-[10px] font-bold text-gray-400 uppercase tracking-widest self-start">Time Tracker</h3>

                <div className="text-4xl font-black text-white tracking-widest my-4">01:24:08</div>

                <div className="flex gap-3">
                    <button className="w-10 h-10 rounded-full bg-white/20 hover:bg-white/30 text-white flex items-center justify-center backdrop-blur-md transition-all">
                        <Pause size={18} fill="currentColor" />
                    </button>
                    <button className="w-10 h-10 rounded-full bg-red-500/80 hover:bg-red-500 text-white flex items-center justify-center shadow-lg transition-all">
                        <Square size={16} fill="currentColor" />
                    </button>
                </div>
            </div>
        </div>
    );
};
