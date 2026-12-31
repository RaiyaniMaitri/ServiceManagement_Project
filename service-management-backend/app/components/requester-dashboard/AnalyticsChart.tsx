"use client";

import React from "react";

const data = [
    { day: 'S', value: 65 },
    { day: 'M', value: 45 },
    { day: 'T', value: 85, highlighted: true, activeValue: '74%' },
    { day: 'W', value: 95 },
    { day: 'T', value: 55 },
    { day: 'F', value: 75, striped: true },
    { day: 'S', value: 40, striped: true },
];

export const AnalyticsChart = () => {
    return (
        <div className="bg-white p-6 rounded-[24px] border border-gray-100 shadow-sm flex flex-col h-full">
            <div className="flex justify-between items-center mb-6">
                <h3 className="font-bold text-gray-800">Project Analytics</h3>
                <div className="flex gap-1">
                    {/* Legend or period selector could go here */}
                </div>
            </div>

            <div className="flex-1 flex items-end justify-between gap-2 px-2 relative min-h-[140px]">
                {data.map((item, i) => (
                    <div key={i} className="flex flex-col items-center gap-3 flex-1">
                        <div className="relative w-full flex items-end justify-center group">
                            {item.highlighted && (
                                <div className="absolute -top-7 left-1/2 -translate-x-1/2 bg-white shadow-xl border border-gray-100 px-1.5 py-0.5 rounded text-[9px] font-bold text-emerald-800 z-10 whitespace-nowrap">
                                    {item.activeValue}
                                    <div className="absolute -bottom-1 left-1/2 -translate-x-1/2 w-1.5 h-1.5 bg-white border-r border-b border-gray-100 rotate-45"></div>
                                </div>
                            )}

                            <div
                                className={`w-full max-w-[32px] rounded-full transition-all duration-500 cursor-pointer ${item.highlighted
                                        ? 'bg-emerald-400 group-hover:bg-emerald-500'
                                        : item.striped
                                            ? 'bg-gray-100 bg-[repeating-linear-gradient(45deg,#f3f4f6,#f3f4f6_4px,#e5e7eb_4px,#e5e7eb_8px)] border border-gray-200'
                                            : 'bg-[#082a1d] group-hover:bg-[#0c3d2a]'
                                    }`}
                                style={{ height: `${item.value}%` }}
                            >
                                {item.highlighted && (
                                    <div className="w-1.5 h-1.5 bg-white rounded-full mx-auto mt-2 shadow-sm"></div>
                                )}
                            </div>
                        </div>
                        <span className="text-xs font-bold text-gray-300">{item.day}</span>
                    </div>
                ))}
            </div>
        </div>
    );
};
