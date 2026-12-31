import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

export async function POST(request: Request) {
    try {
        const body = await request.json();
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

        return NextResponse.json(result);
    } catch (error) {
        console.error("Error creating request:", error);
        return NextResponse.json({ error: "Failed to create request" }, { status: 500 });
    }
}

export async function GET() {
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
        return NextResponse.json(requests);
    } catch (error) {
        return NextResponse.json({ error: "Failed to fetch requests" }, { status: 500 });
    }
}
