import { createClient } from "@supabase/supabase-js"

const url = process.env.NEXT_PUBLIC_SUPABASE_URL!
const svcKey = process.env.SUPABASE_SERVICE_ROLE_KEY!

async function main() {
  console.log("Creating storage buckets via REST API...")

  const supabase = createClient(url, svcKey, {
    auth: { autoRefreshToken: false, persistSession: false },
  })

  const buckets = [
    {
      id: "avatars",
      name: "avatars",
      public: false,
      file_size_limit: 2 * 1024 * 1024,
      allowed_mime_types: ["image/jpeg", "image/png", "image/webp"],
    },
    {
      id: "order-attachments",
      name: "order-attachments",
      public: false,
      file_size_limit: 5 * 1024 * 1024,
      allowed_mime_types: ["image/jpeg", "image/png", "image/webp", "application/pdf"],
    },
  ]

  for (const bucket of buckets) {
    const { data, error } = await supabase.storage.createBucket(bucket.id, {
      public: bucket.public,
      fileSizeLimit: bucket.file_size_limit,
      allowedMimeTypes: bucket.allowed_mime_types,
    })

    if (error) {
      if (error.message.includes("already exists")) {
        console.log(`  ✓ ${bucket.id} — already exists`)
      } else {
        console.log(`  ✗ ${bucket.id} — ${error.message}`)
      }
    } else {
      console.log(`  ✓ ${bucket.id} — created`)
    }
  }

  // Verify
  const { data: list } = await supabase.storage.listBuckets()
  console.log("\nBuckets:", list?.map(b => `${b.id} (${b.public ? "public" : "private"}, ${((b.file_size_limit ?? 0) / 1024 / 1024).toFixed(0)}MB)`).join(", "))
}

main().catch(console.error)
