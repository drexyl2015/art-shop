import { NextRequest, NextResponse } from "next/server";

export async function POST(req: NextRequest) {
  const { name, email, message } = await req.json();

  if (!name || !email || !message) {
    return NextResponse.json({ error: "All fields are required" }, { status: 400 });
  }

  // Log to console in development; wire up Nodemailer/Resend for production
  console.log("Contact form submission:", { name, email, message });

  // TODO: Replace with email sending logic, e.g.:
  // await sendEmail({ to: process.env.EMAIL_TO, subject: `Message from ${name}`, html: `...` });

  return NextResponse.json({ success: true });
}
