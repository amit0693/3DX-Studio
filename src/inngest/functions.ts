import { inngest } from "./client";
import { sendEmail, quoteConfirmationEmail, orderStatusEmail } from "@/lib/resend";
import { prisma } from "@/lib/prisma";

// ─── 1. Quote Created ─────────────────────────────────
export const onQuoteCreated = inngest.createFunction(
  { id: "on-quote-created", retries: 3 },
  { event: "quote/created" },
  async ({ event, step }) => {
    const { quoteId, userEmail, userName, material, quantity } = event.data;

    // Send customer confirmation
    await step.run("send-customer-confirmation", async () => {
      await sendEmail({
        to: userEmail,
        subject: "Quote Request Received — 3Dx Studio",
        html: quoteConfirmationEmail({ name: userName, quoteId, material, quantity }),
      });
    });

    // Alert admin via Slack
    await step.run("alert-admin-slack", async () => {
      if (!process.env.SLACK_WEBHOOK_URL) return;
      await fetch(process.env.SLACK_WEBHOOK_URL, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          text: `📦 New quote request!\n*From:* ${userName} (${userEmail})\n*Material:* ${material} × ${quantity}\n*Quote ID:* ${quoteId.slice(-8).toUpperCase()}`,
        }),
      });
    });

    // Alert admin via email
    await step.run("alert-admin-email", async () => {
      await sendEmail({
        to: process.env.ADMIN_EMAIL!,
        subject: `New Quote Request from ${userName}`,
        html: `<p>New quote submitted by <strong>${userName}</strong> (${userEmail})</p>
               <p>Material: ${material} × ${quantity}</p>
               <p><a href="${process.env.NEXT_PUBLIC_APP_URL}/admin/quotes/${quoteId}">Review Quote →</a></p>`,
      });
    });

    // Schedule abandoned quote reminder (48h)
    await step.sleepUntil("wait-for-quote-followup", new Date(Date.now() + 48 * 60 * 60 * 1000));

    await step.run("check-and-remind", async () => {
      const quote = await prisma.quote.findUnique({ where: { id: quoteId } });
      if (quote && quote.status === "pending") {
        await sendEmail({
          to: userEmail,
          subject: "Your 3Dx Studio Quote Is Being Prepared",
          html: `<p>Hi ${userName},</p><p>Just a heads-up: your quote request is in our queue and you'll hear from us soon. <a href="${process.env.NEXT_PUBLIC_APP_URL}/dashboard">View Dashboard →</a></p>`,
        });
      }
    });
  }
);

// ─── 2. Quote Sent ────────────────────────────────────
export const onQuoteSent = inngest.createFunction(
  { id: "on-quote-sent", retries: 3 },
  { event: "quote/sent" },
  async ({ event, step }) => {
    const { quoteId, userEmail, userName, totalPrice, validUntil } = event.data;

    await step.run("send-quote-email", async () => {
      await sendEmail({
        to: userEmail,
        subject: "Your 3Dx Studio Quote Is Ready",
        html: `<p>Hi ${userName},</p>
               <p>Your quote is ready! Total: <strong>$${totalPrice}</strong></p>
               <p>Valid until: ${new Date(validUntil).toLocaleDateString()}</p>
               <p><a href="${process.env.NEXT_PUBLIC_APP_URL}/dashboard" style="background:#00d4ff;color:#000;padding:12px 24px;border-radius:6px;text-decoration:none;display:inline-block;font-weight:bold;margin-top:16px;">View & Pay →</a></p>`,
      });
    });

    // Schedule expiry reminder (1 day before expiry)
    const expiryDate = new Date(validUntil);
    const reminderDate = new Date(expiryDate.getTime() - 24 * 60 * 60 * 1000);

    if (reminderDate > new Date()) {
      await step.sleepUntil("wait-for-expiry-reminder", reminderDate);

      await step.run("send-expiry-reminder", async () => {
        const quote = await prisma.quote.findUnique({ where: { id: quoteId } });
        if (quote && quote.status === "sent") {
          await sendEmail({
            to: userEmail,
            subject: "⏰ Your Quote Expires Tomorrow — 3Dx Studio",
            html: `<p>Hi ${userName},</p><p>Your quote expires tomorrow. Pay now to lock in your price.</p>
                   <p><a href="${process.env.NEXT_PUBLIC_APP_URL}/dashboard">Pay Now →</a></p>`,
          });
        }
      });
    }
  }
);

// ─── 3. Order Paid ────────────────────────────────────
export const onOrderPaid = inngest.createFunction(
  { id: "on-order-paid", retries: 3 },
  { event: "order/paid" },
  async ({ event, step }) => {
    const { orderId, userEmail, userName, amount } = event.data;

    await step.run("send-payment-confirmation", async () => {
      await sendEmail({
        to: userEmail,
        subject: "Payment Confirmed — 3Dx Studio",
        html: orderStatusEmail({ name: userName, orderId, status: "paid", message: `Payment of $${amount} confirmed. Your job is entering the print queue.` }),
      });
    });

    await step.run("alert-production-slack", async () => {
      if (!process.env.SLACK_WEBHOOK_URL) return;
      await fetch(process.env.SLACK_WEBHOOK_URL, {
        method: "POST",
        body: JSON.stringify({
          text: `✅ Order paid and queued for production!\n*Order:* ${orderId.slice(-8).toUpperCase()}\n*Amount:* $${amount}`,
        }),
        headers: { "Content-Type": "application/json" },
      });
    });
  }
);

// ─── 4. Order Status Updated ──────────────────────────
export const onOrderStatusUpdated = inngest.createFunction(
  { id: "on-order-status-updated", retries: 3 },
  { event: "order/status-updated" },
  async ({ event, step }) => {
    const { orderId, status, userEmail, userName, note } = event.data;

    const NOTIFY_STATUSES = ["printing", "shipped", "delivered"];
    if (!NOTIFY_STATUSES.includes(status)) return;

    await step.run("send-status-email", async () => {
      await sendEmail({
        to: userEmail,
        subject: `Order Update: ${status.replace("_", " ")} — 3Dx Studio`,
        html: orderStatusEmail({ name: userName, orderId, status, message: note }),
      });
    });

    // Post-delivery: request review
    if (status === "delivered") {
      await step.sleepUntil("wait-for-review-request", new Date(Date.now() + 3 * 24 * 60 * 60 * 1000));
      await step.run("send-review-request", async () => {
        await sendEmail({
          to: userEmail,
          subject: "How did your 3D print turn out? — 3Dx Studio",
          html: `<p>Hi ${userName},</p><p>We hope you love your prints! Leave us a quick review — it helps us a lot.</p>
                 <p><a href="${process.env.NEXT_PUBLIC_APP_URL}/dashboard/orders/${orderId}/review">Leave a Review →</a></p>`,
        });
      });
    }
  }
);

// ─── 5. Abandoned Quote Reminders (cron) ─────────────
export const sendAbandonedQuoteReminder = inngest.createFunction(
  { id: "abandoned-quote-reminder", retries: 2 },
  { cron: "0 10 * * 1" }, // Every Monday at 10am
  async ({ step }) => {
    await step.run("find-and-remind", async () => {
      const threeDaysAgo = new Date(Date.now() - 3 * 24 * 60 * 60 * 1000);
      const abandonedQuotes = await prisma.quote.findMany({
        where: { status: "sent", sentAt: { lte: threeDaysAgo } },
        include: { user: true },
        take: 50,
      });

      for (const quote of abandonedQuotes) {
        await sendEmail({
          to: quote.user.email!,
          subject: "Still thinking it over? Your 3Dx Studio quote is waiting",
          html: `<p>Hi ${quote.user.name ?? "there"},</p>
                 <p>You have an open quote for ${quote.quantity}× ${quote.material}. Ready to move forward?</p>
                 <p><a href="${process.env.NEXT_PUBLIC_APP_URL}/dashboard">View Quote →</a></p>`,
        });
      }
      return { reminded: abandonedQuotes.length };
    });
  }
);

// ─── 6. Monthly Admin Report (cron) ──────────────────
export const sendMonthlyReport = inngest.createFunction(
  { id: "monthly-admin-report", retries: 2 },
  { cron: "0 8 1 * *" }, // 1st of every month at 8am
  async ({ step }) => {
    await step.run("generate-report", async () => {
      const firstDay = new Date();
      firstDay.setMonth(firstDay.getMonth() - 1, 1);
      firstDay.setHours(0, 0, 0, 0);
      const lastDay = new Date();
      lastDay.setDate(0);
      lastDay.setHours(23, 59, 59, 999);

      const [orders, revenue, newCustomers] = await Promise.all([
        prisma.order.count({ where: { createdAt: { gte: firstDay, lte: lastDay } } }),
        prisma.order.aggregate({
          where: {
            createdAt: { gte: firstDay, lte: lastDay },
            status: { in: ["paid", "printing", "post_processing", "shipped", "delivered"] },
          },
          _sum: { totalPrice: true },
        }),
        prisma.user.count({ where: { createdAt: { gte: firstDay, lte: lastDay } } }),
      ]);

      const month = firstDay.toLocaleString("default", { month: "long", year: "numeric" });

      await sendEmail({
        to: process.env.ADMIN_EMAIL!,
        subject: `Monthly Report: ${month} — 3Dx Studio`,
        html: `<h2>Monthly Report — ${month}</h2>
               <ul>
                 <li>📦 Total orders: <strong>${orders}</strong></li>
                 <li>💰 Revenue: <strong>$${Number(revenue._sum.totalPrice ?? 0).toFixed(2)}</strong></li>
                 <li>👥 New customers: <strong>${newCustomers}</strong></li>
               </ul>
               <p><a href="${process.env.NEXT_PUBLIC_APP_URL}/admin/analytics">View Full Dashboard →</a></p>`,
      });
    });
  }
);
