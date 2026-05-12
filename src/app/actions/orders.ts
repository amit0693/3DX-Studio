"use server";

import { auth } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { inngest } from "@/inngest/client";
import { orderStatusSchema, type OrderStatusInput } from "@/lib/validations";
import { createCheckoutSession } from "@/lib/stripe";
import { revalidatePath } from "next/cache";

export async function updateOrderStatus(input: OrderStatusInput) {
  const session = await auth();
  if (!session || (session.user.role !== "admin" && session.user.role !== "staff")) {
    return { error: "Unauthorized" };
  }

  const parsed = orderStatusSchema.safeParse(input);
  if (!parsed.success) return { error: parsed.error.errors[0].message };

  const { orderId, status, note } = parsed.data;

  const order = await prisma.order.findUnique({
    where: { id: orderId },
    include: { user: true },
  });
  if (!order) return { error: "Order not found" };

  await prisma.$transaction([
    prisma.order.update({
      where: { id: orderId },
      data: {
        status,
        ...(status === "printing" && { printStartedAt: new Date() }),
        ...(status === "shipped" && { shippedAt: new Date() }),
        ...(status === "delivered" && { deliveredAt: new Date() }),
      },
    }),
    prisma.orderStatusLog.create({
      data: { orderId, status, note, changedBy: session.user.id },
    }),
  ]);

  await inngest.send({
    name: "order/status-updated",
    data: {
      orderId,
      status,
      userId: order.userId,
      userEmail: order.user.email!,
      userName: order.user.name ?? "Customer",
      note,
    },
  });

  revalidatePath(`/admin/orders`);
  revalidatePath(`/track/${orderId}`);
  return { success: true };
}

export async function initiatePayment(quoteId: string) {
  const session = await auth();
  if (!session) return { error: "Unauthorized" };

  const quote = await prisma.quote.findUnique({
    where: { id: quoteId },
    include: { user: true },
  });
  if (!quote) return { error: "Quote not found" };
  if (quote.userId !== session.user.id) return { error: "Unauthorized" };
  if (quote.status !== "sent") return { error: "Quote is not ready for payment" };
  if (!quote.totalPrice) return { error: "Quote has no price" };

  // Create or get order
  let order = await prisma.order.findFirst({ where: { quoteId } });
  if (!order) {
    order = await prisma.order.create({
      data: {
        userId: session.user.id,
        quoteId,
        fileId: quote.fileId,
        status: "quoted",
        material: quote.material,
        finish: quote.finish,
        quantity: quote.quantity,
        color: quote.color,
        notes: quote.notes,
        unitPrice: quote.unitPrice ?? 0,
        totalPrice: quote.totalPrice,
      },
    });
  }

  const checkoutSession = await createCheckoutSession({
    orderId: order.id,
    quoteId,
    amount: Math.round(Number(quote.totalPrice) * 100),
    customerEmail: session.user.email!,
    description: `${quote.quantity}x ${quote.material} (${quote.finish}) print`,
  });

  await prisma.order.update({
    where: { id: order.id },
    data: { stripeSessionId: checkoutSession.id },
  });

  return { checkoutUrl: checkoutSession.url };
}
