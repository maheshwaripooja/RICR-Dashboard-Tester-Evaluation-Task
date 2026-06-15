import { PrismaClient } from '@prisma/client';
import { Pool } from 'pg';
import { PrismaPg } from '@prisma/adapter-pg';

// Initialize a dummy connection pool
const connectionString = "postgresql://user:password@localhost:5432/dummy";
const pool = new Pool({ connectionString });

// Use the adapter to satisfy the constructor
const adapter = new PrismaPg(pool);

export const prisma = new PrismaClient({ adapter });