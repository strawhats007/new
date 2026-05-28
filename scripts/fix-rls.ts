import pg from "pg"
import process from "node:process"

const projectRef = "gigoazyrxoczgfrbetgz"
const svcKey = process.env.SUPABASE_SERVICE_ROLE_KEY!

async function tryConnect(host: string): Promise<pg.Pool | null> {
  try {
    const pool = new pg.Pool({
      host,
      port: 6543,
      database: "postgres",
      user: `postgres.${projectRef}`,
      password: svcKey,
      ssl: { rejectUnauthorized: false },
      connectionTimeoutMillis: 5000,
    })
    const client = await pool.connect()
    await client.query("SELECT 1")
    client.release()
    console.log(`  Connected via ${host}`)
    return pool
  } catch {
    return null
  }
}

const sql = `
create or replace function is_admin()
returns boolean
language sql
security definer
stable
as $$
  select exists (select 1 from public.profiles where id = auth.uid() and role = 'admin');
$$;

drop policy if exists "Admins can read all profiles" on profiles;
drop policy if exists "Admins can manage products" on products;
drop policy if exists "Admins can read all orders" on orders;
drop policy if exists "Admins can update orders" on orders;
drop policy if exists "Admins can read all order items" on order_items;

create policy "Admins can read all profiles" on profiles for select using (is_admin());
create policy "Admins can manage products" on products for all using (is_admin());
create policy "Admins can read all orders" on orders for select using (is_admin());
create policy "Admins can update orders" on orders for update using (is_admin());
create policy "Admins can read all order items" on order_items for select using (is_admin());
`

async function main() {
  console.log("Trying pooler hosts...")
  const hosts = [
    "aws-0-us-east-1.pooler.supabase.com",
    "aws-0-us-east-2.pooler.supabase.com",
    "aws-0-ap-southeast-1.pooler.supabase.com",
    "aws-0-eu-west-1.pooler.supabase.com",
    "aws-0-eu-central-1.pooler.supabase.com",
  ]

  for (const host of hosts) {
    const pool = await tryConnect(host)
    if (pool) {
      const client = await pool.connect()
      await client.query(sql)
      client.release()
      await pool.end()
      console.log("  RLS fix SQL executed successfully")
      process.exit(0)
    }
  }

  console.error("Could not connect to any pooler host.")
  console.error("Run the SQL below manually in Supabase Dashboard → SQL Editor:\n")
  console.log(sql)
  process.exit(1)
}

main().catch(console.error)
