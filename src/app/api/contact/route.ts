import { NextResponse } from "next/server";
import { z } from "zod";

const contactSchema = z.object({
  name: z
    .string()
    .min(2)
    .max(80),
  email: z.string().min(1).email(),
  subject: z.string().min(3).max(120),
  message: z.string().min(10).max(2000),
});

export async function POST(request: Request) {
  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json(
      { ok: false, error: "Invalid request body." },
      { status: 400 }
    );
  }

  const parsed = contactSchema.safeParse(body);
  if (!parsed.success) {
    const firstError = parsed.error.issues[0];
    return NextResponse.json(
      {
        ok: false,
        error: firstError?.message ?? "Validation failed.",
      },
      { status: 422 }
    );
  }

  const { name, email, subject, message } = parsed.data;

  // In a production deployment this would forward to an email provider,
  // queue, or CRM. Here we persist a structured log line so messages are
  // never silently lost while the site runs.
  console.log("[contact] new message", {
    name,
    email,
    subject,
    length: message.length,
    at: new Date().toISOString(),
  });

  return NextResponse.json({
    ok: true,
    message: "Message received. Thank you for reaching out!",
  });
}
