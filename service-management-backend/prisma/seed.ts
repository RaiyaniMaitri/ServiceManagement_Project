
import { PrismaClient } from '@prisma/client'

const prisma = new PrismaClient()

async function main() {
    console.log('Start seeding ...')

    // 1. Create Campus
    const campus = await prisma.campus.upsert({
        where: { CampusID: 1 },
        update: {},
        create: {
            CampusName: 'Main Galaxy Campus',
            Address: '123 Starway',
        },
    })

    // 2. Create Users

    // HOD User
    const hodUser = await prisma.sec_user.upsert({
        where: { UserID: 1 },
        update: {},
        create: {
            UserName: 'HOD Admin',
            EmailAddress: 'hod@enterprise.com',
            Password: 'password123',
            MobileNo: '1111111111',
            CampusID: campus.CampusID,
        },
    })

    // Staff (Technician) - Needs to be in Staff table and User table
    const techUser = await prisma.sec_user.upsert({
        where: { UserID: 2 },
        update: {},
        create: {
            UserName: 'Tech Specialist',
            EmailAddress: 'tech@enterprise.com',
            Password: 'password123',
            MobileNo: '2222222222',
            CampusID: campus.CampusID,
        },
    })

    // Create Staff record for Technician
    const staff = await prisma.staff.create({
        data: {
            StaffName: 'Tech Specialist',
            Email: 'tech@enterprise.com',
            Phone: '2222222222',
            CampusID: campus.CampusID,
        }
    })

    // Requestor User
    const reqUser = await prisma.sec_user.upsert({
        where: { UserID: 3 },
        update: {},
        create: {
            UserName: 'Requestor One',
            EmailAddress: 'req@enterprise.com',
            Password: 'password123',
            MobileNo: '3333333333',
            CampusID: campus.CampusID,
        },
    })

    console.log({ hodUser, techUser, reqUser, staff })
}

main()
    .then(async () => {
        await prisma.$disconnect()
    })
    .catch(async (e) => {
        console.error(e)
        await prisma.$disconnect()
        process.exit(1)
    })
