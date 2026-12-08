import { drizzle } from "drizzle-orm/node-postgres";
import { Pool } from "pg";
import * as schema from "./leads-schema";

const globalForDb = globalThis as unknown as {
  pool: Pool | undefined;
  publicPool: Pool | undefined;
};

/** Owner connection: server-side only (migrations, admin reads). */
const pool =
  globalForDb.pool ??
  new Pool({
    connectionString: process.env.DATABASE_URL,
    max: 5,
  });

/**
 * Insert-only connection used by the public capture route.
 * The role has INSERT on `leads` and no SELECT / UPDATE / DELETE.
 */
const publicPool =
  globalForDb.publicPool ??
  new Pool({
    connectionString: process.env.DATABASE_URL_PUBLIC ?? process.env.DATABASE_URL,
    max: 3,
  });

if (process.env.NODE_ENV !== "production") {
  globalForDb.pool = pool;
  globalForDb.publicPool = publicPool;
}

export const db = drizzle(pool, { schema });
export const publicDb = drizzle(publicPool, { schema });
