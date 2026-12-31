"use client";

import React from "react";
import { Video } from "lucide-react";

export const Reminders = () => {
    return (
        <div className="bg-white p-6 rounded-[24px] border border-gray-100 shadow-sm flex flex-col h-full">
            <h3 className="font-bold text-gray-800 mb-6">Reminders</h3>

            <div className="mb-6">
                <h4 className="text-base font-bold text-gray-800 leading-tight mb-1">Meeting with Arc Company</h4>
                <p className="text-xs text-gray-400">Time : 02.00 pm - 04.00 pm</p>
            </div>

            <button className="w-full bg-[#082a1d] hover:bg-[#0c3d2a] text-white py-3 rounded-2xl flex items-center justify-center gap-2 transition-colors mt-auto">
                <Video size={18} />
                <span className="text-sm font-bold">Start Meeting</span>
            </button>
        </div>
    );
};
