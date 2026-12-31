import React from "react";

export const PriorityBadge = ({ priority }: { priority: string }) => {
    const styles: Record<string, string> = {
        High: "text-red-600 bg-red-50 border-red-100",
        Medium: "text-orange-600 bg-orange-50 border-orange-100",
        Low: "text-green-600 bg-green-50 border-green-100",
    };

    return (
        <span className={`px-2 py-0.5 rounded border text-[10px] font-black uppercase tracking-wider ${styles[priority] || "text-gray-600 bg-gray-50 border-gray-100"}`}>
            {priority}
        </span>
    );
};
