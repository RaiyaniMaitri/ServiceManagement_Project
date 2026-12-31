import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

export async function GET(
    request: Request,
    { params }: { params: { id: string } }
) {
    try {
        const { id } = params;
        const serviceRequestId = parseInt(id);

        const requestData = await prisma.servicerequest.findUnique({
            where: { ServiceRequestID: serviceRequestId },
            include: {
                servicerequesttype: {
                    include: {
                        servicedept: true
                    }
                },
                servicerequeststatus: true,
                staff: true,
                sec_user: true
            }
        });

        if (!requestData) {
            return NextResponse.json({ error: "Request not found" }, { status: 404 });
        }

        const replies = await prisma.servicerequestreply.findMany({
            where: { ServiceRequestID: serviceRequestId },
            include: {
                sec_user: true,
                staff: true,
                servicerequeststatus: true
            },
            orderBy: { ServiceRequestReplyDateTime: 'asc' }
        });

        return NextResponse.json({ request: requestData, replies });
    } catch (error) {
        console.error("Error fetching request details:", error);
        return NextResponse.json({ error: "Internal Server Error" }, { status: 500 });
    }
}

export async function PATCH(
    request: Request,
    { params }: { params: { id: string } }
) {
    try {
        const { id } = params;
        const body = await request.json();
        const { StaffID, ServiceRequestStatusID } = body;

        const result = await prisma.servicerequest.update({
            where: { ServiceRequestID: parseInt(id) },
            data: {
                StaffID: StaffID !== undefined ? StaffID : undefined,
                ServiceRequestStatusID: ServiceRequestStatusID !== undefined ? ServiceRequestStatusID : undefined,
                Modified: new Date()
            },
            include: {
                servicerequeststatus: true,
                staff: true
            }
        });

        return NextResponse.json(result);
    } catch (error) {
        console.error("Error updating request:", error);
        return NextResponse.json({ error: "Failed to update request" }, { status: 500 });
    }
}

export async function POST(
    request: Request,
    { params }: { params: { id: string } }
) {
    try {
        const { id } = params;
        const body = await request.json();
        const { description, statusId, attachmentPath, attachmentName } = body;
        const userId = 1; // Simulated session user
        const now = new Date();

        // 1. Create the reply
        const reply = await prisma.servicerequestreply.create({
            data: {
                ServiceRequestID: parseInt(id),
                ServiceRequestReplyDescription: description,
                ServiceRequestReplyDateTime: now,
                ServiceRequestStatusID: statusId,
                AttachmentPath: attachmentPath || null,
                AttachmentFileOriginalName: attachmentName || null,
                UserID: userId,
                Created: now,
                Modified: now,
            },
            include: {
                staff: true,
                servicerequeststatus: true
            }
        });

        // 2. Update parent request status and modified time
        await prisma.servicerequest.update({
            where: { ServiceRequestID: parseInt(id) },
            data: {
                ServiceRequestStatusID: statusId,
                Modified: now
            }
        });

        return NextResponse.json(reply);
    } catch (error) {
        console.error("Error creating reply:", error);
        return NextResponse.json({ error: "Failed to post reply" }, { status: 500 });
    }
}
