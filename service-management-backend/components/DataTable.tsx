import React from "react";

interface DataTableProps {
    data: any[];
    columns: {
        key: string;
        header: string;
        render?: (item: any) => React.ReactNode;
    }[];
    onRowClick?: (item: any) => void;
}

export const DataTable = ({ data, columns, onRowClick }: DataTableProps) => {
    return (
        <div className="w-full overflow-x-auto rounded-xl border border-gray-200 bg-white shadow-sm">
            <table className="w-full text-sm text-left">
                <thead className="bg-gray-50 text-gray-500 uppercase text-xs font-bold">
                    <tr>
                        {columns.map((col) => (
                            <th key={col.key} className="px-6 py-3 border-b border-gray-200">
                                {col.header}
                            </th>
                        ))}
                    </tr>
                </thead>
                <tbody className="divide-y divide-gray-200">
                    {data.map((item, i) => (
                        <tr
                            key={i}
                            className={`hover:bg-gray-50 transition-colors ${onRowClick ? "cursor-pointer" : ""}`}
                            onClick={() => onRowClick?.(item)}
                        >
                            {columns.map((col) => (
                                <td key={col.key} className="px-6 py-4 whitespace-nowrap text-gray-700">
                                    {col.render ? col.render(item) : item[col.key]}
                                </td>
                            ))}
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    );
};
