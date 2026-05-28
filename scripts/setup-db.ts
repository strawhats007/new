import { readFileSync } from "fs"
import { resolve, dirname } from "path"
import pg from "pg"

async function main() {
  const projectRef = process.env.NEXT_PUBLIC_SUPABASE_URL!.match(
    /https:\/\/(.+)\.supabase\.co/,
  )![1]
  const svcKey = process.env.SUPABASE_SERVICE_ROLE_KEY!

  // Try connection pooler with service_role key as password
  const poolerHost = `${projectRef}.pooler.supabase.com`
  const pool = new pg.Pool({
    host: poolerHost,
    port: 6543,
    database: "postgres",
    user: `postgres.${projectRef}`,
    password: svcKey,
    ssl: { rejectUnauthorized: false },
    connectionTimeoutMillis: 10000,
  })

  const client = await pool.connect()
  console.log("Connected to Supabase Postgres via pooler")

  const sqlPath = resolve(dirname(__dirname), "lib/supabase/seed.sql")
  const sql = readFileSync(sqlPath, "utf-8")

  console.log("Running seed.sql...")
  await client.query(sql)
  console.log("Seed SQL executed successfully")

  client.release()
  await pool.end()

  // Verify tables
  const { createClient } = await import("@supabase/supabase-js")
  const supabase = createClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    svcKey,
    { auth: { autoRefreshToken: false, persistSession: false } },
  )

  const tables = ["profiles", "products", "cart_items", "orders", "order_items", "discount_codes"]
  for (const table of tables) {
    const { error } = await supabase.from(table).select("*", { count: "exact", head: true })
    console.log(error ? `  ✗ ${table}: ${error.message}` : `  ✓ ${table}`)
  }
}

main().catch((err) => {
  console.error("Setup failed:", err.message)
  console.error("\nTroubleshooting:")
  console.error("1. Make sure .env.local has real keys")
  console.error("2. Run the SQL manually in Supabase Dashboard → SQL Editor")
  console.error("   Script path: lib/supabase/seed.sql")
  process.exit(1)
})
