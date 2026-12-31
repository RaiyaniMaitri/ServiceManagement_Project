import React from "react";

export const StatusBadge = ({ status, children }: { status: string; children: React.ReactNode }) => {
    const styles: Record<string, string> = {
        pending: "bg-yellow-100 text-yellow-700",
        "in-progress": "bg-blue-100 text-blue-700",
        completed: "bg-green-100 text-green-700",
        closed: "bg-gray-100 text-gray-700",
    };

    return (
        <span className={`px-2.5 py-0.5 rounded-full text-xs font-bold ${styles[status] || "bg-gray-100 text-gray-700"}`}>
            {children}
        </span>
    );
};
