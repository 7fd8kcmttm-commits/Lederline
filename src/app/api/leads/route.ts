import { NextResponse } from "next/server";
import { publicDb } from "@/lib/db";
import { leads } from "@/lib/leads-schema";
import { leadInsertSchema } from "@/lib/leads-schema";
import { sendChecklist } from "@/lib/email";

export async function POST(request: Request) {
  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json(
      { error: "Invalid request." },
      { status: 400 }
    );
  }

  const parsed = leadInsertSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      { error: parsed.error.issues[0]?.message ?? "Invalid request." },
      { status: 400 }
    );
  }

  // Honeypot: silently drop bot submissions as if they succeeded.
  const honeypotFields = [
    (body as { hp?: unknown })?.hp,
    (body as { company_website?: unknown })?.company_website,
  ];
  if (
    honeypotFields.some(
      (v) => typeof v === "string" && v.trim() !== ""
    )
  ) {
    return NextResponse.json({ ok: true });
  }

  const { email, source, tier } = parsed.data;

  try {
    // Insert-only role: no SELECT, UPDATE or DELETE is possible from the app.
    await publicDb.insert(leads).values({
      email: email.toLowerCase(),
      source,
      tier: tier ?? null,
    });
  } catch {
    return NextResponse.json(
      { error: "Could not save your signup. Please try again." },
      { status: 500 }
    );
  }

  // Send the export checklist. Never block the signup on email delivery.
  await sendChecklist(email.toLowerCase());

  return NextResponse.json({
    ok: true,
    checkoutEnabled: Boolean(process.env.STRIPE_SECRET_KEY),
  });
}
