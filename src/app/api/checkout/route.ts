import { NextResponse } from "next/server";
import { z } from "zod";
import { getStripe, isProductId, PRODUCTS, type ProductId } from "@/lib/stripe";
import { siteUrl } from "@/lib/email";

const bodySchema = z.object({
  productId: z.string(),
  email: z.string().trim().email(),
});

export async function POST(request: Request) {
  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "Invalid request." }, { status: 400 });
  }

  const parsed = bodySchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      { error: parsed.error.issues[0]?.message ?? "Invalid request." },
      { status: 400 }
    );
  }

  const { email } = parsed.data;
  if (!isProductId(parsed.data.productId)) {
    return NextResponse.json({ error: "Unknown product." }, { status: 400 });
  }
  const productId = parsed.data.productId as ProductId;
  const product = PRODUCTS[productId];

  if (!process.env.STRIPE_SECRET_KEY) {
    return NextResponse.json(
      { error: "Checkout is not configured yet." },
      { status: 503 }
    );
  }

  const base = siteUrl();

  try {
    const stripe = getStripe();
    const session = await stripe.checkout.sessions.create({
      mode: product.mode,
      customer_email: email,
      client_reference_id: productId,
      line_items: [
        {
          quantity: 1,
          price_data: {
            currency: product.currency,
            unit_amount: product.amountCents,
            recurring:
              product.mode === "subscription"
                ? { interval: "month" }
                : undefined,
            product_data: { name: product.name },
          },
        },
      ],
      success_url: `${base}/?checkout=success&tier=${encodeURIComponent(
        product.tier
      )}`,
      cancel_url: `${base}/?checkout=cancelled`,
    });

    return NextResponse.json({ ok: true, url: session.url });
  } catch (e) {
    console.error(
      "stripe checkout failed",
      e instanceof Error ? e.message : "unknown"
    );
    return NextResponse.json(
      { error: "Could not start checkout. Please try again." },
      { status: 500 }
    );
  }
}
