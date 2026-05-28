import { NextRequest } from "next/server"
import { handleUpload } from "@/lib/upload-handler"

export async function POST(request: NextRequest) {
  return handleUpload(request, "order-attachments")
}
