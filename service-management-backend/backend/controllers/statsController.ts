import { Request, Response } from "express";
import { prisma } from "../../lib/prisma";

export const getStats = async (req: Request, res: Response) => {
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
        const statusMetrics = statusBreakdown.map((s: any) => ({
            name: s.ServiceRequestStatusName,
            count: s._count.servicerequest,
            color: s.ServiceRequestStatusCssClass || '#ccc'
        }));

        const departmentMetrics = deptBreakdown.map((d: any) => ({
            name: d.ServiceDeptName,
            count: d.servicerequesttype.reduce((acc: any, curr: any) => acc + curr._count.servicerequest, 0)
        }));

        res.json({
            total,
            pending,
            resolved,
            statusMetrics,
            departmentMetrics,
            efficiency: "94%", // Simulated
            avgResolutionTime: "4.2h" // Simulated
        });
    } catch (error) {
        console.error("Stats API Error (Backend):", error);
        res.status(500).json({ error: "Failed to fetch stats" });
    }
};
