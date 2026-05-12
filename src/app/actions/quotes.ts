"use server";

import { auth } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { inngest } from "@/inngest/client";
import { quoteSchema, sendQuoteSchema, type QuoteInput } from "@/lib/validations";
import { revalidatePath } from "next/cache";

export async function createQuote(input: QuoteInput & { fileId?: string }) {
  const session = await auth();
  if (!session) return { error: "Unauthorized" };

  const parsed = quoteSchema.safeParse(input);
  if (!parsed.success) return { error: parsed.error.errors[0].message };

  try {
    const quote = await prisma.quote.create({
      data: {
        userId: session.user.id,
        fileId: input.fileId ?? null,
        material: parsed.data.material,
        finish: parsed.data.finish,
        quantity: parsed.data.quantity,
        color: parsed.data.color,
        notes: parsed.data.notes,
      },
    });

    // Fire automation event
    await inngest.send({
      name: "quote/created",
      data: {
        quoteId: quote.id,
        userId: session.user.id,
        userEmail: session.user.email!,
        userName: session.user.name ?? "Customer",
        material: parsed.data.material,
        quantity: parsed.data.quantity,
      },
    });

    revalidatePath("/dashboard");
    return { quoteId: quote.id };
  } catch (err) {
    console.error("createQuote error:", err);
    return { error: "Failed to create quote" };
  }
}

export async function sendQuoteToCustomer(input: unknown) {
  const session = await auth();
  if (!session || (session.user.role !== "admin" && session.user.role !== "staff")) {
    return { error: "Unauthorized" };
  }

  const parsed = sendQuoteSchema.safeParse(input);
  if (!parsed.success) return { error: parsed.error.errors[0].message };

  const { quoteId, unitPrice, notes, validDays } = parsed.data;

  const quote = await prisma.quote.findUnique({
    where: { id: quoteId },
    include: { user: true },
  });
  if (!quote) return { error: "Quote not found" };

  const totalPrice = unitPrice * quote.quantity;
  const validUntil = new Date(Date.now() + validDays * 24 * 60 * 60 * 1000);

  const [updatedQuote] = await prisma.$transaction([
    prisma.quote.update({
      where: { id: quoteId },
      data: {
        unitPrice,
        totalPrice,
        adminNotes: notes,
        status: "sent",
        validUntil,
        sentAt: new Date(),
        reviewedBy: session.user.id,
        reviewedAt: new Date(),
      },
    }),
  ]);

  await inngest.send({
    name: "quote/sent",
    data: {
      quoteId,
      userId: quote.userId,
      userEmail: quote.user.email!,
      userName: quote.user.name ?? "Customer",
      unitPrice,
      totalPrice,
      material: quote.material,
      quantity: quote.quantity,
      validUntil: validUntil.toISOString(),
    },
  });

  revalidatePath("/admin/quotes");
  return { success: true };
}
