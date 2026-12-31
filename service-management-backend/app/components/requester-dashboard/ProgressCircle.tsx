"use client";

import React from "react";

export const ProgressCircle = () => {
    const percentage = 41;
    const strokeWidth = 14;
    const radius = 70;
    const circumference = radius * Math.PI; // Semi-circle
    const strokeDashoffset = circumference - (percentage / 100) * circumference;

    return (
        <div className="bg-white p-6 rounded-[24px] border border-gray-100 shadow-sm flex flex-col h-full relative overflow-hidden">
            <h3 className="font-bold text-gray-800 mb-6">Project Progress</h3>

            <div className="flex-1 flex flex-col items-center justify-center relative">
                <svg className="w-48 h-24 transform rotate-0" viewBox="0 0 160 80">
                    <path
                        d="M 10,80 A 70,70 0 0,1 150,80"
                        fill="none"
                        stroke="#f3f4f6"
                        strokeWidth={strokeWidth}
                        strokeLinecap="round"
                    />
                    <path
                        d="M 10,80 A 70,70 0 0,1 150,80"
                        fill="none"
                        stroke="#065f46"
                        strokeWidth={strokeWidth}
                        strokeLinecap="round"
                        strokeDasharray={circumference}
                        strokeDashoffset={strokeDashoffset}
                        className="transition-all duration-1000 ease-out"
                    />
                </svg>

                <div className="absolute top-[35%] flex flex-col items-center">
                    <span className="text-4xl font-black text-gray-800">{percentage}%</span>
                    <span className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">Project Ended</span>
                </div>
            </div>

            <div className="flex justify-center gap-4 mt-2">
                <div className="flex items-center gap-1.5">
                    <div className="w-2.5 h-2.5 rounded-full bg-emerald-600"></div>
                    <span className="text-[10px] font-bold text-gray-500">Completed</span>
                </div>
                <div className="flex items-center gap-1.5">
                    <div className="w-2.5 h-2.5 rounded-full bg-emerald-900"></div>
                    <span className="text-[10px] font-bold text-gray-500">In Progress</span>
                </div>
                <div className="flex items-center gap-1.5">
                    <div className="w-2.5 h-2.5 border border-gray-300 rounded-full flex items-center justify-center overflow-hidden">
                        <div className="w-full h-full bg-[repeating-linear-gradient(45deg,transparent,transparent_2px,#d1d5db_2px,#d1d5db_4px)]"></div>
                    </div>
                    <span className="text-[10px] font-bold text-gray-500">Pending</span>
                </div>
            </div>
        </div>
    );
};
