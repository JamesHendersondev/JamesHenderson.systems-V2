import { defineConfig } from "drizzle-kit";

const databaseUrl = process.env.DATABASE_URL?.trim();

const drizzleConfig = defineConfig({
  dialect: "postgresql",
  schema: "./src/server/db/schema/contact.ts",
  out: "./src/server/db/migrations",
  strict: true,
  verbose: true,
  ...(databaseUrl ? { dbCredentials: { url: databaseUrl } } : {}),
});

export default drizzleConfig;
