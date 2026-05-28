import { createClient } from "@supabase/supabase-js"

async function main() {
  const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL
  const svcKey = process.env.SUPABASE_SERVICE_ROLE_KEY

  if (!supabaseUrl || !svcKey) {
    console.error("Missing SUPABASE env vars in .env.local")
    process.exit(1)
  }

  const supabase = createClient(supabaseUrl, svcKey, {
    auth: { autoRefreshToken: false, persistSession: false },
  })

  const email = "admin@otakuvaultbd.com"
  const password = "Admin123!"

  const { data: user, error: createError } = await supabase.auth.admin.createUser({
    email,
    password,
    email_confirm: true,
    user_metadata: { full_name: "Admin" },
  })

  if (createError) {
    console.error("Create user failed:", createError.message)
    process.exit(1)
  }

  console.log("User created:", user.user?.email)

  const { error: profileError } = await supabase
    .from("profiles")
    .update({ role: "admin" })
    .eq("id", user.user!.id)

  if (profileError) {
    console.error("Update role failed:", profileError.message)
    process.exit(1)
  }

  console.log("Role set to admin")
  console.log("\nLogin at http://localhost:3000/login")
  console.log(`Email: ${email}`)
  console.log(`Password: ${password}`)
}

main()
