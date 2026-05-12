import { NextRequest, NextResponse } from "next/server";
import { stripe } from "@/lib/stripe";
import { prisma } from "@/lib/prisma";
import { inngest } from "@/inngest/client";
import Stripe from "stripe";

export const runtime = "nodejs";

export async function POST(req: NextRequest) {
  const body = await req.text();
  const sig = req.headers.get("stripe-signature");

  if (!sig) return NextResponse.json({ error: "No signature" }, { status: 400 });

  let event: Stripe.Event;
  try {
    event = stripe.webhooks.constructEvent(body, sig, process.env.STRIPE_WEBHOOK_SECRET!);
  } catch (err) {
    console.error("Stripe webhook signature error:", err);
    return NextResponse.json({ error: "Invalid signature" }, { status: 400 });
  }

  try {
    switch (event.type) {
      case "checkout.session.completed": {
        const session = event.data.object as Stripe.Checkout.Session;
        const { orderId, quoteId } = session.metadata ?? {};
        if (!orderId) break;

        const order = await prisma.order.update({
          where: { id: orderId },
          data: {
            status: "paid",
            stripePaymentId: session.payment_intent as string,
            paidAt: new Date(),
          },
          include: { user: true },
        });

        await prisma.$transaction([
          prisma.orderStatusLog.create({
            data: { orderId, status: "paid", note: "Payment confirmed via Stripe" },
          }),
          ...(quoteId ? [prisma.quote.update({
            where: { id: quoteId },
            data: { status: "accepted" },
          })] : []),
        ]);

        await inngest.send({
          name: "order/paid",
          data: {
            orderId,
            userId: order.userId,
            userEmail: order.user.email!,
            userName: order.user.name ?? "Customer",
            amount: Number(order.totalPrice),
          },
        });
        break;
      }

      case "payment_intent.payment_failed": {
        const pi = event.data.object as Stripe.PaymentIntent;
        console.error("Payment failed:", pi.id);
        break;
      }
    }
  } catch (err) {
    console.error("Webhook handler error:", err);
    return NextResponse.json({ error: "Webhook processing failed" }, { status: 500 });
  }

  return NextResponse.json({ received: true });
}
