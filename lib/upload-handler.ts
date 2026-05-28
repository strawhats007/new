import { NextRequest, NextResponse } from "next/server"
import { createAdminClient } from "@/services/supabase/admin"
import {
  validateServerSide,
  sanitizeStoragePath,
  type UploadBucket,
} from "@/lib/utils/file-upload"
import { checkUploadRateLimit } from "@/lib/utils/rate-limiter"

async function authenticate(request: NextRequest): Promise<{ userId: string } | { error: NextResponse }> {
  const authHeader = request.headers.get("authorization") ?? ""
  const token = authHeader.replace("Bearer ", "")

  if (!token) {
    return { error: NextResponse.json({ error: "Unauthorized — no token" }, { status: 401 }) }
  }

  const supabase = createAdminClient()
  const { data: { user }, error } = await supabase.auth.getUser(token)

  if (error || !user) {
    return { error: NextResponse.json({ error: "Unauthorized — invalid token" }, { status: 401 }) }
  }

  return { userId: user.id }
}

export async function handleUpload(
  request: NextRequest,
  bucket: UploadBucket,
): Promise<NextResponse> {
  const auth = await authenticate(request)
  if ("error" in auth) return auth.error
  const { userId } = auth

  const rateLimit = checkUploadRateLimit(userId)
  if (!rateLimit.allowed) {
    return NextResponse.json({
      error: "Rate limit exceeded. Max 10 uploads per hour.",
      resetAt: rateLimit.resetAt,
    }, { status: 429 })
  }

  const formData = await request.formData()
  const file = formData.get("file") as File | null

  if (!file) {
    return NextResponse.json({ error: "No file provided" }, { status: 400 })
  }

  if (file.size === 0) {
    return NextResponse.json({ error: "Empty file" }, { status: 400 })
  }

  const arrayBuffer = await file.arrayBuffer()
  const buffer = new Uint8Array(arrayBuffer)

  const validation = validateServerSide(buffer, file.type, file.size, bucket, file.name)
  if (!validation.valid) {
    return NextResponse.json({ error: validation.error }, { status: 400 })
  }

  const storagePath = sanitizeStoragePath(userId, file.name)

  const supabase = createAdminClient()
  const { data, error: uploadError } = await supabase.storage
    .from(bucket)
    .upload(storagePath, buffer, {
      contentType: file.type,
      upsert: false,
    })

  if (uploadError) {
    if (uploadError.message.includes("Bucket not found")) {
      return NextResponse.json({
        error: `Bucket '${bucket}' not configured. Run storage SQL setup first.`,
      }, { status: 500 })
    }
    return NextResponse.json({ error: uploadError.message }, { status: 500 })
  }

  const { data: { publicUrl } } = supabase.storage.from(bucket).getPublicUrl(storagePath)

  return NextResponse.json({
    success: true,
    path: storagePath,
    url: publicUrl,
    bucket,
    remaining: rateLimit.remaining,
  })
}
