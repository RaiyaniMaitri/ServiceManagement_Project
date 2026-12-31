import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

export async function GET(request: Request) {
    try {
        const [
            total,
            pending,
            resolved,
            statusBreakdown,
            deptBreakdown
        ] = await Promise.all([
            prisma.servicerequest.count(),
            prisma.servicerequest.count({
                where: { servicerequeststatus: { IsOpen: true } }
            }),
            prisma.servicerequest.count({
                where: { servicerequeststatus: { IsOpen: false } }
            }),
            prisma.servicerequeststatus.findMany({
                include: {
                    _count: {
                        select: { servicerequest: true }
                    }
                }
            }),
            prisma.servicedept.findMany({
                include: {
                    servicerequesttype: {
                        include: {
                            _count: {
                                select: { servicerequest: true }
                            }
                        }
                    }
                }
            })
        ]);

        // Transform breakdowns for charts
        const statusMetrics = statusBreakdown.map(s => ({
            name: s.ServiceRequestStatusName,
            count: s._count.servicerequest,
            color: s.ServiceRequestStatusCssClass || '#ccc'
        }));

        const departmentMetrics = deptBreakdown.map(d => ({
            name: d.ServiceDeptName,
            count: d.servicerequesttype.reduce((acc, curr) => acc + curr._count.servicerequest, 0)
        }));

        return NextResponse.json({
            total,
            pending,
            resolved,
            statusMetrics,
            departmentMetrics,
            efficiency: "94%", // Simulated
            avgResolutionTime: "4.2h" // Simulated
        });
    } catch (error) {
        console.error("Stats API Error:", error);
        return NextResponse.json({ error: "Failed to fetch stats" }, { status: 500 });
    }
}
