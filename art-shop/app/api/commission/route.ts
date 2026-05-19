import { NextRequest, NextResponse } from "next/server";
import nodemailer from "nodemailer";
import { escapeHtml } from "@/lib/escapeHtml";
import { rateLimit } from "@/lib/rateLimit";

interface CommissionRequest {
  name: string;
  email: string;
  artworkType?: string;
  medium?: string;
  dimensions?: string;
  concept: string;
  colourPalette?: string;
  budget: string;
  timeline?: string;
  useCase?: string;
  notes?: string;
}

async function sendCommissionEmail(data: CommissionRequest) {
  const host = process.env.SMTP_HOST;
  const user = process.env.SMTP_USER;
  const pass = process.env.SMTP_PASS;

  const artistEmail = process.env.EMAIL_TO ?? "daresadiq2008@yahoo.com";

  if (!host || !user || !pass) {
    console.log("[Commission] New request:", data);
    return;
  }

  const transport = nodemailer.createTransport({
    host,
    port: Number(process.env.SMTP_PORT ?? 587),
    secure: false,
    auth: { user, pass },
  });

  const row = (label: string, value?: string) =>
    value
      ? `<tr>
          <td style="padding:8px 0;color:#78716c;width:160px;vertical-align:top">${escapeHtml(label)}</td>
          <td style="padding:8px 0">${escapeHtml(value)}</td>
        </tr>`
      : "";

  await transport.sendMail({
    from: process.env.EMAIL_FROM ?? user,
    to: artistEmail,
    replyTo: data.email,
    subject: `New Commission Brief from ${data.name} — ${data.budget}`,
    html: `
      <div style="font-family:sans-serif;max-width:640px;margin:0 auto;color:#1c1917">
        <h2 style="color:#78350f;border-bottom:2px solid #fef3c7;padding-bottom:12px">
          New Commission Request
        </h2>
        <table style="width:100%;border-collapse:collapse;margin-top:16px">
          ${row("From", `${data.name} &lt;${data.email}&gt;`)}
          ${row("Artwork Type", data.artworkType)}
          ${row("Medium", data.medium)}
          ${row("Dimensions", data.dimensions)}
          ${row("Budget", data.budget)}
          ${row("Timeline", data.timeline)}
          ${row("Intended Use", data.useCase)}
          ${row("Colour Palette", data.colourPalette)}
        </table>

        <div style="margin-top:20px;background:#fafaf9;border-left:3px solid #d97706;padding:16px 20px;border-radius:4px">
          <p style="margin:0 0 6px;font-size:12px;color:#78716c;text-transform:uppercase;letter-spacing:0.08em">Concept &amp; Description</p>
          <p style="margin:0;line-height:1.6;white-space:pre-wrap">${escapeHtml(data.concept)}</p>
        </div>

        ${
          data.notes
            ? `<div style="margin-top:16px;background:#fafaf9;border-left:3px solid #a8a29e;padding:16px 20px;border-radius:4px">
                <p style="margin:0 0 6px;font-size:12px;color:#78716c;text-transform:uppercase;letter-spacing:0.08em">Additional Notes</p>
                <p style="margin:0;line-height:1.6;white-space:pre-wrap">${escapeHtml(data.notes)}</p>
              </div>`
            : ""
        }

        <p style="margin-top:24px;font-size:13px;color:#a8a29e">
          Reply directly to this email to respond to the client at <a href="mailto:${escapeHtml(data.email)}" style="color:#d97706">${escapeHtml(data.email)}</a>.
        </p>
      </div>
    `,
  });

  // Auto-reply to client
  await transport.sendMail({
    from: process.env.EMAIL_FROM ?? user,
    to: data.email,
    subject: "Commission Brief Received — Sadiq's Art Studio",
    html: `
      <div style="font-family:sans-serif;max-width:540px;margin:0 auto;color:#1c1917">
        <h2 style="color:#78350f;border-bottom:2px solid #fef3c7;padding-bottom:12px">
          Brief Received
        </h2>
        <p>Hello ${escapeHtml(data.name)},</p>
        <p>Thank you for submitting your commission brief. I've received all the details and will review your request carefully.</p>
        <p>You can expect a personalised quote and reply within <strong>2 business days</strong>.</p>
        <p style="color:#78716c;font-size:13px">
          In the meantime, feel free to browse the existing collection at
          <a href="https://sadiqsart.com/artworks" style="color:#d97706">sadiqsart.com/artworks</a>
          for inspiration.
        </p>
        <p>Warm regards,<br/><strong>Sadiq</strong><br/>Sadiq's Art Studio · Dresden, Germany</p>
      </div>
    `,
  });
}

export async function POST(req: NextRequest) {
  const limited = rateLimit(req, { limit: 5, windowMs: 60_000 });
  if (limited) return limited;

  try {
    const data: CommissionRequest = await req.json();

    if (!data.name?.trim() || !data.email?.trim() || !data.concept?.trim() || !data.budget?.trim()) {
      return NextResponse.json(
        { error: "Name, email, concept, and budget are required." },
        { status: 400 }
      );
    }

    await sendCommissionEmail(data);
    return NextResponse.json({ ok: true });
  } catch (err) {
    console.error("Commission API error:", err);
    return NextResponse.json(
      { error: "Failed to send commission request." },
      { status: 500 }
    );
  }
}
