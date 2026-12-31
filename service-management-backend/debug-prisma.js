const { PrismaClient } = require('@prisma/client');
const prisma = new PrismaClient();
console.log('Prisma Client initialized with engine type:', PrismaClient.engineType || 'Unknown');
prisma.$connect()
  .then(() => console.log('Successfully connected to DB'))
  .catch(err => {
    console.error('Connection failed:', err.message);
    process.exit(1);
  });
