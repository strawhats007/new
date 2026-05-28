import { NextResponse } from "next/server"
import { contactSchema } from "@/lib/validations/contact"

export async function POST(request: Request) {
  try {
    const body = await request.json()
    const parsed = contactSchema.safeParse(body)

    if (!parsed.success) {
      return NextResponse.json(
        { error: "Validation failed", details: parsed.error.flatten() },
        { status: 400 },
      )
    }

    // TODO: Send email notification or store in DB
    console.log("Contact form submission:", parsed.data)

    return NextResponse.json({ success: true })
  } catch {
    return NextResponse.json(
      { error: "Invalid request body" },
      { status: 400 },
    )
  }
}
