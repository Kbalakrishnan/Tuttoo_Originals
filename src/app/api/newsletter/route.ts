import { NextResponse } from "next/server";
import { z } from "zod";

const newsletterSchema = z.object({
  email: z.string().email().optional(),
  whatsapp: z.string().min(7).optional(),
  dropId: z.string().optional(),
  source: z.string().optional(),
}).refine((data) => Boolean(data.email || data.whatsapp), {
  message: "Provide either an email address or WhatsApp number.",
});

/**
 * POST /api/newsletter
 *
 * Plug in Resend Audiences, Brevo (EU GDPR friendly), or Klaviyo here.
 * For WhatsApp theatrical drop notifications, connect Meta WhatsApp Business Cloud API.
 */
export async function POST(req: Request) {
  try {
    const body = await req.json();
    const parsed = newsletterSchema.parse(body);

    const channel = parsed.email ? "email" : "WhatsApp";
    return NextResponse.json({
      ok: true,
      mode: "demo-stub",
      channel,
      message: parsed.email
        ? `Locked in! Early access alerts will go to ${parsed.email}. Use code FIRSTDROP10 at checkout.`
        : `WhatsApp drop alert registered for ${parsed.whatsapp}!`,
    });
  } catch (err) {
    if (err instanceof z.ZodError) {
      return NextResponse.json(
        { error: err.issues[0]?.message ?? "Invalid contact information." },
        { status: 400 }
      );
    }
    return NextResponse.json({ error: "Unable to process signup." }, { status: 400 });
  }
}
