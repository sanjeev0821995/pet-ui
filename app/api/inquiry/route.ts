import { NextResponse } from "next/server";

const fallbackRecipient = process.env.INQUIRY_TO_EMAIL ?? "sales@petprecision.in";

type InquiryPayload = {
  name?: string;
  phone?: string;
  email?: string;
  requirement?: string;
  topic?: string;
  attachmentName?: string;
};

function buildMailBody(payload: InquiryPayload) {
  return [
    `Topic: ${payload.topic ?? "General Inquiry"}`,
    `Name: ${payload.name ?? ""}`,
    `Phone: ${payload.phone ?? ""}`,
    `Email: ${payload.email ?? ""}`,
    `Attachment: ${payload.attachmentName ?? "N/A"}`,
    "",
    "Requirement:",
    payload.requirement ?? "",
  ].join("\n");
}

export async function POST(request: Request) {
  let payload: InquiryPayload;

  try {
    payload = (await request.json()) as InquiryPayload;
  } catch {
    return NextResponse.json({ error: "Invalid request payload." }, { status: 400 });
  }

  if (!payload.name || !payload.phone || !payload.email || !payload.requirement) {
    return NextResponse.json({ error: "Please provide name, phone, email, and requirement." }, { status: 400 });
  }

  const subject = `${payload.topic ?? "Inquiry"} | ${payload.name}`;
  const message = buildMailBody(payload);

  const smtpHost = process.env.SMTP_HOST;
  const smtpPort = process.env.SMTP_PORT;
  const smtpUser = process.env.SMTP_USER;
  const smtpPass = process.env.SMTP_PASS;

  if (smtpHost && smtpPort && smtpUser && smtpPass) {
    try {
      const nodemailer = await import("nodemailer");

      const transporter = nodemailer.createTransport({
        host: smtpHost,
        port: Number(smtpPort),
        secure: Number(smtpPort) === 465,
        auth: {
          user: smtpUser,
          pass: smtpPass,
        },
      });

      await transporter.sendMail({
        from: process.env.SMTP_FROM ?? smtpUser,
        to: fallbackRecipient,
        replyTo: payload.email,
        subject,
        text: message,
      });

      return NextResponse.json({ message: "Inquiry sent successfully. Our team will contact you shortly." });
    } catch {
      return NextResponse.json({ error: "Email service failed. Please try again." }, { status: 500 });
    }
  }

  const mailtoUrl = `mailto:${encodeURIComponent(fallbackRecipient)}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(message)}`;

  return NextResponse.json({
    message: "Inquiry captured. Email gateway is not configured on this deployment, please send via your mail client.",
    mailtoUrl,
  });
}
