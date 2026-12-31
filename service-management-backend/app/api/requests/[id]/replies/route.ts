import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

export async function POST(
    request: Request,
    { params }: { params: { id: string } }
) {
    try {
        const { id } = params;
        const body = await request.json();
        const { description, statusId, staffId } = body;

        // Simulate session user
        const userId = 1;
        const now = new Date();

        const reply = await prisma.servicerequestreply.create({
            data: {
                ServiceRequestID: parseInt(id),
                ServiceRequestReplyDescription: description,
                ServiceRequestReplyDateTime: now,
                UserID: userId,
                StaffID: staffId || null,
                ServiceRequestStatusID: statusId,
                Created: now,
                Modified: now
            }
        });

        // Update request status if changed in the reply
        if (statusId) {
            await prisma.servicerequest.update({
                where: { ServiceRequestID: parseInt(id) },
                data: {
                    ServiceRequestStatusID: statusId,
                    Modified: now
                }
            });
        }

        return NextResponse.json(reply);
    } catch (error) {
        console.error("Error posting reply:", error);
        return NextResponse.json({ error: "Failed to post reply" }, { status: 500 });
    }
}
