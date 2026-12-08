import { Client } from "pg";

async function main() {
  const client = new Client({
    connectionString: process.env.DATABASE_URL,
    ssl: { rejectUnauthorized: false },
  });
  await client.connect();
  const res = await client.query(
    "SELECT id, email, source, tier, created_at FROM leads ORDER BY created_at DESC LIMIT 25"
  );
  console.table(res.rows);
  const count = await client.query("SELECT count(*)::int AS n FROM leads");
  console.log("total leads:", count.rows[0].n);
  await client.end();
}

main().catch((e) => {
  console.error(e);
  process.exit(1);
});
