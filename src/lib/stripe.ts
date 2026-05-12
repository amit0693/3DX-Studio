import Stripe from "stripe";

export const stripe = new Stripe(process.env.STRIPE_SECRET_KEY!, {
  apiVersion: "2024-06-20",
  typescript: true,
});

export async function createCheckoutSession({
  orderId,
  quoteId,
  amount,
  currency = "usd",
  customerEmail,
  description,
}: {
  orderId: string;
  quoteId: string;
  amount: number; // in cents
  currency?: string;
  customerEmail: string;
  description: string;
}) {
  const session = await stripe.checkout.sessions.create({
    payment_method_types: ["card"],
    mode: "payment",
    customer_email: customerEmail,
    line_items: [
      {
        price_data: {
          currency,
          product_data: {
            name: `3D Print Order #${orderId.slice(-8).toUpperCase()}`,
            description,
          },
          unit_amount: amount,
        },
        quantity: 1,
      },
    ],
    metadata: { orderId, quoteId },
    success_url: `${process.env.NEXT_PUBLIC_APP_URL}/dashboard/orders/${orderId}?payment=success`,
    cancel_url: `${process.env.NEXT_PUBLIC_APP_URL}/dashboard/orders/${orderId}?payment=cancelled`,
  });
  return session;
}
