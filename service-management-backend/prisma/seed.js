const { PrismaClient } = require('@prisma/client');
const prisma = new PrismaClient();

async function main() {
    const userId = 1;
    const now = new Date();

    console.log('--- Seeding Master Data ---');

    // 1. Campus
    const campus = await prisma.campus.upsert({
        where: { CampusID: 1 },
        update: {},
        create: {
            CampusID: 1,
            CampusName: 'Main Campus',
            Address: '123 Education St',
            Created: now,
            Modified: now
        }
    });
    console.log('Campus seeded');

    // 2. User (for relations)
    await prisma.sec_user.upsert({
        where: { UserID: 1 },
        update: {},
        create: {
            UserID: 1,
            UserName: 'admin',
            EmailAddress: 'admin@system.com',
            Password: 'password123',
            MobileNo: '1234567890',
            CampusID: campus.CampusID,
            Created: now,
            Modified: now
        }
    });

    // 3. Departments
    const depts = [
        { id: 1, name: 'IT Support', desc: 'Hardware and Software issues' },
        { id: 2, name: 'Estates & Facilities', desc: 'Building and maintenance' },
        { id: 3, name: 'Human Resources', desc: 'People and payroll' }
    ];

    for (const d of depts) {
        await prisma.servicedept.upsert({
            where: { ServiceDeptID: d.id },
            update: {},
            create: {
                ServiceDeptID: d.id,
                ServiceDeptName: d.name,
                Description: d.desc,
                CampusID: campus.CampusID,
                UserID: userId,
                Created: now,
                Modified: now
            }
        });
    }
    console.log('Departments seeded');

    // 4. Statuses
    const statuses = [
        { id: 1, name: 'Open', sys: 'Open', css: 'bg-blue-500', seq: 1, open: true },
        { id: 2, name: 'In Progress', sys: 'In_Progress', css: 'bg-amber-500', seq: 2, open: true },
        { id: 3, name: 'Resolved', sys: 'Resolved', css: 'bg-emerald-500', seq: 3, open: false },
        { id: 4, name: 'Closed', sys: 'Closed', css: 'bg-gray-500', seq: 4, open: false }
    ];

    for (const s of statuses) {
        await prisma.servicerequeststatus.upsert({
            where: { ServiceRequestStatusID: s.id },
            update: {},
            create: {
                ServiceRequestStatusID: s.id,
                ServiceRequestStatusName: s.name,
                ServiceRequestStatusSystemName: s.sys,
                ServiceRequestStatusCssClass: s.css,
                Sequence: s.seq,
                IsOpen: s.open,
                UserID: userId,
                Created: now,
                Modified: now
            }
        });
    }
    console.log('Statuses seeded');

    // 5. Service Types (This is what the user is missing!)
    const types = [
        { id: 1, name: 'Hardware Issue', desc: 'Laptop, Keyboard, Monitor replacement' },
        { id: 2, name: 'Software Installation', desc: 'New software or license requests' },
        { id: 3, name: 'Network/WiFi', desc: 'Connectivity issues or VPN access' },
        { id: 4, name: 'General Support', desc: 'Other general queries' }
    ];

    for (const t of types) {
        await prisma.servicetype.upsert({
            where: { ServiceTypeID: t.id },
            update: {},
            create: {
                ServiceTypeID: t.id,
                ServiceTypeName: t.name,
                Description: t.desc,
                Sequence: t.id,
                UserID: userId,
                Created: now,
                Modified: now,
                IsForStaff: true,
                IsForStudent: true
            }
        });
    }
    console.log('Service Types seeded');

    console.log('--- Seeding Complete ---');
}

main()
    .catch(e => {
        console.error(e);
        process.exit(1);
    })
    .finally(async () => {
        await prisma.$disconnect();
    });
