import { NextResponse } from "next/server";
import { z } from "zod";

const contactSchema = z.object({
  topic: z.enum(["support", "wholesale"]),
  name: z.string().min(2),
  email: z.string().email(),
  city: z.string().optional(),
  quantity: z.string().optional(),
  message: z.string().min(8),
});

/**
 * POST /api/contact
 *
 * Production: forward to Resend / Postmark / Slack webhook for customer support
 * and wholesale theatrical screening bundle requests across Poland & EU.
 */
export async function POST(req: Request) {
  try {
    const body = await req.json();
    const parsed = contactSchema.parse(body);

    return NextResponse.json({
      ok: true,
      mode: "demo-stub",
      ticketId: `MSG-${Date.now().toString().slice(-6)}`,
      message:
        parsed.topic === "wholesale"
          ? "Thanks! Our Warsaw studio will reply with bulk screening bundle pricing within 24 hours."
          : "Thanks for reaching out! We typically respond within 1 business day.",
    });
  } catch (err) {
    if (err instanceof z.ZodError) {
      return NextResponse.json(
        { error: "Please complete name, valid email, and a short message (8+ chars)." },
        { status: 400 }
      );
    }
    return NextResponse.json({ error: "Failed to submit inquiry." }, { status: 400 });
  }
}
