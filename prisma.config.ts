import "dotenv/config";  // .env file load karega

import { defineConfig, env } from "prisma/config";  // Yeh import important hai

export default defineConfig({
  schema: "prisma/schema.prisma",  // Agar schema alag folder mein hai to path adjust karo

  migrations: {
    path: "prisma/migrations",  // Optional, agar migrations use kar rahe ho
  },

  datasource: {
    url: env("DATABASE_URL"),  // Yeh yahan define karo
  },
});