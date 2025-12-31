import { PrismaPg } from "@prisma/adapter-pg";
// @ts-ignore
import { Pool } from "pg"; // 👈 Yeh line lagane se Netlify ka 'Type Error' khatam ho jayega
import { PrismaClient } from "@prisma/client";

const pool = new Pool({
  connectionString: process.env.DATABASE_URL,
});

const adapter = new PrismaPg(pool);

const prismaClientSingleton = () =>
  new PrismaClient({ adapter });

declare global {
  var prisma: ReturnType<typeof prismaClientSingleton> | undefined;
}

const prisma = globalThis.prisma ?? prismaClientSingleton();

if (process.env.NODE_ENV !== "production") {
  globalThis.prisma = prisma;
}

export default prisma;