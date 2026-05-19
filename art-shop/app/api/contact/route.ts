import { NextRequest, NextResponse } from "next/server";
import { rateLimit } from "@/lib/rateLimit";

export async function POST(req: NextRequest) {
  const limited = rateLimit(req, { limit: 5, windowMs: 60_000 });
  if (limited) return limited;

  let name: string, email: string, message: string;
  try {
    const body = await req.json();
    name = body?.name;
    email = body?.email;
    message = body?.message;
  } catch {
    return NextResponse.json({ error: "Invalid request body" }, { status: 400 });
  }

  if (!name || !email || !message) {
    return NextResponse.json({ error: "All fields are required" }, { status: 400 });
  }

  // Log to console in development; wire up Nodemailer/Resend for production
  console.log("Contact form submission:", { name, email, message });

  // TODO: Replace with email sending logic, e.g.:
  // await sendEmail({ to: process.env.EMAIL_TO, subject: `Message from ${name}`, html: `...` });

  return NextResponse.json({ success: true });
}
