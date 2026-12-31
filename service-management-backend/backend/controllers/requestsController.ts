import { Request, Response } from "express";
import { prisma } from "../../lib/prisma";

export const createRequest = async (req: Request, res: Response) => {
    try {
        const body = req.body;
        const { title, description, deptId, requestTypeId, priority, attachments } = body;

        // Simulate session user
        const userId = 1;
        const now = new Date();

        // Generate Request Number (e.g., REQ-2024-001)
        const count = await prisma.servicerequest.count();
        const year = now.getFullYear();
        const serviceRequestNo = `REQ-${year}-${(count + 1).toString().padStart(4, '0')}`;

        // Get default status for new request (usually "Open" or "Pending")
        const defaultStatus = await prisma.servicerequeststatus.findFirst({
            where: { ServiceRequestStatusSystemName: 'Open' }
        });

        const result = await prisma.servicerequest.create({
            data: {
                ServiceRequestNo: serviceRequestNo,
                ServiceRequestDateTime: now,
                ServiceRequestTitle: title,
                ServiceRequestDescription: description,
                ServiceRequestTypeID: parseInt(requestTypeId),
                ServiceRequestStatusID: defaultStatus?.ServiceRequestStatusID || 1,
                PriorityLevel: priority,
                UserID: userId,
                Created: now,
                Modified: now,
                AttachmentPath: attachments?.[0] || null, // Simplified for first attachment
                AttachmentFileOriginalName: attachments?.[0] || null,
                AttachmentPath2: attachments?.[1] || null,
                AttachmentPath3: attachments?.[2] || null,
                AttachmentPath4: attachments?.[3] || null,
                AttachmentPath5: attachments?.[4] || null,
            }
        });

        // Update Request Count for the Type
        await prisma.servicerequesttype.update({
            where: { ServiceRequestTypeID: parseInt(requestTypeId) },
            data: {
                RequestTotal: { increment: 1 },
                RequestPending: { increment: 1 }
            }
        });

        res.json(result);
    } catch (error) {
        console.error("Error creating request (Backend):", error);
        res.status(500).json({ error: "Failed to create request" });
    }
};

export const getAllRequests = async (req: Request, res: Response) => {
    try {
        const requests = await prisma.servicerequest.findMany({
            include: {
                servicerequesttype: true,
                servicerequeststatus: true,
                staff: true,
                sec_user: true
            },
            orderBy: { ServiceRequestDateTime: 'desc' }
        });
        res.json(requests);
    } catch (error) {
        console.error("Error fetching requests (Backend):", error);
        res.status(500).json({ error: "Failed to fetch requests" });
    }
};

export const getRequestById = async (req: Request, res: Response) => {
    const id = req.params.id as string;
    try {
        const request = await prisma.servicerequest.findUnique({
            where: { ServiceRequestID: parseInt(id) },
            include: {
                servicerequesttype: {
                    include: {
                        servicedept: true,
                        servicetype: true
                    }
                },
                servicerequeststatus: true,
                staff: true,
                sec_user: true
            }
        });
        if (!request) return res.status(404).json({ error: "Request not found" });
        res.json(request);
    } catch (error) {
        console.error(`Error fetching request ${id} (Backend):`, error);
        res.status(500).json({ error: "Failed to fetch request details" });
    }
};
