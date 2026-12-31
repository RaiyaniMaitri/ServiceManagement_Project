"use client";

import React from "react";
import Image from "next/image";
import { Plus } from "lucide-react";

const members = [
    { name: "Alexandra Deff", role: "Github Project Repository", status: "Completed", color: "bg-emerald-100 text-emerald-700" },
    { name: "Edwin Adenike", role: "Integrate User Authentication System", status: "In Progress", color: "bg-orange-100 text-orange-600" },
    { name: "Isaac Oluwatemilorun", role: "Develop Search and Filter Functionality", status: "Pending", color: "bg-pink-100 text-pink-600" },
    { name: "David Oshodi", role: "Responsive Layout for Homepage", status: "In Progress", color: "bg-orange-100 text-orange-600" },
];

export const TeamCollaboration = () => {
    return (
        <div className="bg-white p-6 rounded-[24px] border border-gray-100 shadow-sm flex flex-col h-full">
            <div className="flex justify-between items-center mb-6">
                <h3 className="font-bold text-gray-800">Team Collaboration</h3>
                <button className="flex items-center gap-1.5 px-3 py-1.5 border border-gray-100 rounded-lg text-xs font-bold text-gray-500 hover:bg-gray-50">
                    <Plus size={14} />
                    Add Member
                </button>
            </div>

            <div className="flex flex-col gap-4">
                {members.map((member, i) => (
                    <div key={i} className="flex items-center justify-between">
                        <div className="flex items-center gap-3">
                            <div className="w-8 h-8 rounded-full bg-gray-200 overflow-hidden relative border border-white shrink-0">
                                <div className="w-full h-full bg-gradient-to-br from-indigo-100 to-indigo-200"></div>
                            </div>
                            <div className="min-w-0">
                                <h4 className="text-xs font-bold text-gray-800 truncate">{member.name}</h4>
                                <p className="text-[10px] text-gray-400 truncate">Working on <span className="font-bold text-gray-500">{member.role}</span></p>
                            </div>
                        </div>
                        <span className={`text-[9px] font-bold px-2 py-0.5 rounded-md shrink-0 ${member.color}`}>
                            {member.status}
                        </span>
                    </div>
                ))}
            </div>
        </div>
    );
};
