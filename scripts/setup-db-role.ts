import { Client } from "pg";

const role = "ledgerline_app";
const password = process.env.LEDGERLINE_APP_PASSWORD!;

async function main() {
  const client = new Client({
    connectionString: process.env.DATABASE_URL,
    ssl: { rejectUnauthorized: false },
  });
  await client.connect();

  await client.query(`
    DO $$
    BEGIN
      IF NOT EXISTS (SELECT 1 FROM pg_roles WHERE rolname = '${role}') THEN
        CREATE ROLE ${role} LOGIN PASSWORD '${password}';
      ELSE
        ALTER ROLE ${role} LOGIN PASSWORD '${password}';
      END IF;
    END
    $$;
  `);

  // Public role: INSERT only on leads. No SELECT, UPDATE or DELETE.
  await client.query(`REVOKE ALL ON TABLE leads FROM PUBLIC;`);
  await client.query(`REVOKE ALL ON TABLE leads FROM ${role};`);
  await client.query(`GRANT INSERT ON TABLE leads TO ${role};`);
  await client.query(`GRANT USAGE ON SCHEMA public TO ${role};`);
  await client.query(`REVOKE ALL ON SCHEMA public FROM ${role};`);
  await client.query(`GRANT USAGE ON SCHEMA public TO ${role};`);

  await client.end();
  console.log(`Role ${role} configured: INSERT-only on leads.`);
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
