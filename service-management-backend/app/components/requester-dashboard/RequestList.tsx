"use client";

import React from "react";
import { Plus } from "lucide-react";

const projects = [
    { id: 1, name: "Develop API Endpoints", date: "Nov 26, 2024", color: "bg-blue-500" },
    { id: 2, name: "Onboarding Flow", date: "Nov 28, 2024", color: "bg-emerald-500" },
    { id: 3, name: "Build Dashboard", date: "Nov 30, 2024", color: "bg-orange-400" },
    { id: 4, name: "Optimize Page Load", date: "Dec 5, 2024", color: "bg-yellow-500" },
    { id: 5, name: "Cross-Browser Testing", date: "Dec 8, 2024", color: "bg-purple-600" },
];

export const RequestList = () => {
    return (
        <div className="bg-white p-6 rounded-[24px] border border-gray-100 shadow-sm flex flex-col h-full">
            <div className="flex justify-between items-center mb-6">
                <h3 className="font-bold text-gray-800 text-base">Project</h3>
                <button className="flex items-center gap-1.5 px-3 py-1.5 border border-gray-100 rounded-lg text-xs font-bold text-gray-500 hover:bg-gray-50 transition-colors">
                    <Plus size={14} />
                    New
                </button>
            </div>

            <div className="flex flex-col gap-4 overflow-y-auto pr-2">
                {projects.map((project) => (
                    <div key={project.id} className="flex items-center justify-between group cursor-pointer">
                        <div className="flex items-center gap-3">
                            <div className="relative">
                                <div className={`w-8 h-8 rounded-full ${project.color} flex items-center justify-center opacity-20`}></div>
                                <div className={`absolute inset-0 flex items-center justify-center`}>
                                    <div className={`w-1.5 h-3 ${project.color} rotate-45 rounded-full`}></div>
                                </div>
                            </div>
                            <div>
                                <h4 className="text-xs font-bold text-gray-800 leading-tight group-hover:text-emerald-700 transition-colors">{project.name}</h4>
                                <p className="text-[10px] text-gray-400">Due date: {project.date}</p>
                            </div>
                        </div>
                        <div className="w-1.5 h-1.5 rounded-full bg-gray-200 group-hover:bg-emerald-200"></div>
                    </div>
                ))}
            </div>
        </div>
    );
};
