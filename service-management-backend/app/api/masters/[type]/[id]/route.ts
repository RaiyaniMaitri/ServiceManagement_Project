import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

export async function PATCH(
    request: Request,
    { params }: { params: { type: string, id: string } }
) {
    const { type, id } = params;
    const body = await request.json();
    const numericId = parseInt(id);

    try {
        let result;
        const now = new Date();
        const updateData = {
            ...body,
            Modified: now,
        };

        switch (type) {
            case "departments":
                result = await prisma.servicedept.update({
                    where: { ServiceDeptID: numericId },
                    data: updateData
                });
                break;
            case "statuses":
                result = await prisma.servicerequeststatus.update({
                    where: { ServiceRequestStatusID: numericId },
                    data: updateData
                });
                break;
            case "request-types":
                result = await prisma.servicerequesttype.update({
                    where: { ServiceRequestTypeID: numericId },
                    data: updateData
                });
                break;
            case "staff":
                result = await prisma.staff.update({
                    where: { StaffID: numericId },
                    data: updateData
                });
                break;
            case "mapping":
                result = await prisma.servicerequesttypewiseperson.update({
                    where: { ServiceRequestTypeWisePersonID: numericId },
                    data: {
                        ...body,
                        FromDate: body.FromDate ? new Date(body.FromDate) : undefined,
                        ToDate: body.ToDate ? new Date(body.ToDate) : undefined,
                        Modified: now
                    }
                });
                break;
            case "service-types":
                result = await prisma.servicetype.update({
                    where: { ServiceTypeID: numericId },
                    data: updateData
                });
                break;
            case "campuses":
                result = await prisma.campus.update({
                    where: { CampusID: numericId },
                    data: updateData
                });
                break;
            case "dept-persons":
                result = await prisma.servicedeptperson.update({
                    where: { ServiceDeptPersonID: numericId },
                    data: {
                        ...body,
                        FromDate: body.FromDate ? new Date(body.FromDate) : undefined,
                        ToDate: body.ToDate ? new Date(body.ToDate) : undefined,
                        Modified: now
                    }
                });
                break;
            default:
                return NextResponse.json({ error: "Master type not supported for update" }, { status: 400 });
        }

        return NextResponse.json(result);
    } catch (error) {
        console.error(`Error updating ${type}:`, error);
        return NextResponse.json({ error: "Internal Server Error" }, { status: 500 });
    }
}

export async function DELETE(
    request: Request,
    { params }: { params: { type: string, id: string } }
) {
    const { type, id } = params;
    const numericId = parseInt(id);

    try {
        let result;
        switch (type) {
            case "departments":
                result = await prisma.servicedept.delete({ where: { ServiceDeptID: numericId } });
                break;
            case "statuses":
                result = await prisma.servicerequeststatus.delete({ where: { ServiceRequestStatusID: numericId } });
                break;
            case "request-types":
                result = await prisma.servicerequesttype.delete({ where: { ServiceRequestTypeID: numericId } });
                break;
            case "staff":
                result = await prisma.staff.delete({ where: { StaffID: numericId } });
                break;
            case "mapping":
                result = await prisma.servicerequesttypewiseperson.delete({ where: { ServiceRequestTypeWisePersonID: numericId } });
                break;
            case "service-types":
                result = await prisma.servicetype.delete({ where: { ServiceTypeID: numericId } });
                break;
            case "campuses":
                result = await prisma.campus.delete({ where: { CampusID: numericId } });
                break;
            case "dept-persons":
                result = await prisma.servicedeptperson.delete({ where: { ServiceDeptPersonID: numericId } });
                break;
            default:
                return NextResponse.json({ error: "Master type not supported for deletion" }, { status: 400 });
        }

        return NextResponse.json({ success: true, deleted: result });
    } catch (error) {
        console.error(`Error deleting ${type}:`, error);
        return NextResponse.json({ error: "Internal Server Error" }, { status: 500 });
    }
}
