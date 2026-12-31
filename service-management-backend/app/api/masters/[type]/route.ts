import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

export async function GET(
    request: Request,
    { params }: { params: Promise<{ type: string }> }
) {
    const { type } = await params;

    try {
        let data;
        switch (type) {
            case "campuses":
                data = await prisma.campus.findMany({
                    orderBy: { CampusName: "asc" },
                });
                break;
            case "departments":
                const depts = await prisma.servicedept.findMany({
                    include: {
                        campus: true,
                        sec_user: true
                    },
                    orderBy: { ServiceDeptName: "asc" },
                });
                data = depts.map(d => ({
                    ...d,
                    CampusName: d.campus?.CampusName,
                    UserName: d.sec_user?.UserName
                }));
                break;
            case "statuses":
                data = await prisma.servicerequeststatus.findMany({
                    orderBy: { Sequence: "asc" },
                });
                break;
            case "service-types":
                data = await prisma.servicetype.findMany({
                    orderBy: { Sequence: "asc" },
                });
                break;
            case "request-types":
                const reqTypes = await prisma.servicerequesttype.findMany({
                    include: {
                        servicetype: true,
                        servicedept: true
                    },
                    orderBy: { Sequence: "asc" },
                });
                data = reqTypes.map(rt => ({
                    ...rt,
                    ServiceTypeName: rt.servicetype?.ServiceTypeName,
                    ServiceDeptName: rt.servicedept?.ServiceDeptName
                }));
                break;
            case "staff":
                const staffList = await prisma.staff.findMany({
                    include: {
                        campus: true
                    },
                    orderBy: { StaffName: "asc" },
                });
                data = staffList.map(s => ({
                    ...s,
                    CampusName: s.campus?.CampusName
                }));
                break;
            case "mapping":
                const mappings = await prisma.servicerequesttypewiseperson.findMany({
                    include: {
                        servicerequesttype: true,
                        staff: true
                    },
                    orderBy: { Created: "desc" },
                });
                data = mappings.map(m => ({
                    ...m,
                    ServiceRequestTypeName: m.servicerequesttype?.ServiceRequestTypeName,
                    StaffName: m.staff?.StaffName
                }));
                break;
            case "dept-persons":
                const deptPersons = await prisma.servicedeptperson.findMany({
                    include: {
                        servicedept: true,
                        staff: true
                    },
                    orderBy: { Created: "desc" },
                });
                data = deptPersons.map(dp => ({
                    ...dp,
                    ServiceDeptName: dp.servicedept?.ServiceDeptName,
                    StaffName: dp.staff?.StaffName
                }));
                break;
            default:
                return NextResponse.json({ error: "Invalid master type" }, { status: 400 });
        }

        // Helper to handle Decimal and Boolean serialization for UI
        const safeData = JSON.parse(JSON.stringify(data, (key, value) => {
            if (typeof value === 'boolean') {
                return value ? "Yes" : "No";
            }
            if (typeof value === 'object' && value !== null && (value.constructor?.name === 'Decimal' || typeof value.toFixed === 'function')) {
                return value.toString();
            }
            return value;
        }));

        return NextResponse.json(safeData);
    } catch (error) {
        console.error(`Error fetching ${type}:`, error);
        return NextResponse.json({ error: "Internal Server Error" }, { status: 500 });
    }
}

export async function POST(
    request: Request,
    { params }: { params: Promise<{ type: string }> }
) {
    const { type } = await params;
    const body = await request.json();

    try {
        let result;
        const userId = 1; // Simulated session user
        const now = new Date();

        const dataWithMeta = {
            ...body,
            UserID: userId,
            Created: now,
            Modified: now,
        };

        switch (type) {
            case "departments":
                result = await prisma.servicedept.create({ data: dataWithMeta });
                break;
            case "statuses":
                result = await prisma.servicerequeststatus.create({ data: dataWithMeta });
                break;
            case "service-types":
                result = await prisma.servicetype.create({ data: dataWithMeta });
                break;
            case "request-types":
                result = await prisma.servicerequesttype.create({ data: dataWithMeta });
                break;
            case "mapping":
                result = await prisma.servicerequesttypewiseperson.create({
                    data: {
                        ...body,
                        FromDate: body.FromDate ? new Date(body.FromDate) : now,
                        ToDate: body.ToDate ? new Date(body.ToDate) : null,
                        UserID: userId,
                        Created: now,
                        Modified: now,
                    }
                });
                break;
            case "staff":
                result = await prisma.staff.create({ data: dataWithMeta });
                break;
            case "campuses":
                result = await prisma.campus.create({ data: dataWithMeta });
                break;
            case "dept-persons":
                result = await prisma.servicedeptperson.create({
                    data: {
                        ...body,
                        FromDate: body.FromDate ? new Date(body.FromDate) : now,
                        ToDate: body.ToDate ? new Date(body.ToDate) : null,
                        UserID: userId,
                        Created: now,
                        Modified: now,
                    }
                });
                break;
            default:
                return NextResponse.json({ error: "Master type not supported for creation yet" }, { status: 400 });
        }

        return NextResponse.json(result);
    } catch (error) {
        console.error(`Error creating ${type}:`, error);
        return NextResponse.json({ error: "Internal Server Error" }, { status: 500 });
    }
}
