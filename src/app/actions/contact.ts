"use server";

import { prisma } from "@/lib/prisma";
import { sendEmail } from "@/lib/resend";
import { contactSchema, newsletterSchema } from "@/lib/validations";

export async function submitContact(input: unknown) {
  const parsed = contactSchema.safeParse(input);
  if (!parsed.success) return { error: parsed.error.errors[0].message };

  const { name, email, subject, message } = parsed.data;

  await prisma.contactMessage.create({ data: { name, email, subject, message } });

  // Notify admin
  await sendEmail({
    to: process.env.ADMIN_EMAIL!,
    subject: `New Contact: ${subject ?? "General Inquiry"} from ${name}`,
    html: `<p><strong>From:</strong> ${name} &lt;${email}&gt;</p>
           <p><strong>Subject:</strong> ${subject ?? "—"}</p>
           <p>${message.replace(/\n/g, "<br/>")}</p>`,
  });

  // Auto-reply
  await sendEmail({
    to: email,
    subject: "We received your message — 3Dx Studio",
    html: `<p>Hi ${name},</p>
           <p>Thanks for reaching out! We'll get back to you within 1 business day.</p>
           <p>— 3Dx Studio Team</p>`,
  });

  return { success: true };
}

export async function subscribeNewsletter(input: unknown) {
  const parsed = newsletterSchema.safeParse(input);
  if (!parsed.success) return { error: "Invalid email" };

  await prisma.newsletterSubscriber.upsert({
    where: { email: parsed.data.email },
    update: { isActive: true },
    create: { email: parsed.data.email },
  });

  return { success: true };
}
