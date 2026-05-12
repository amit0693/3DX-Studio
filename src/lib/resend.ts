import { Resend } from "resend";

export const resend = new Resend(process.env.RESEND_API_KEY);

export async function sendEmail({
  to,
  subject,
  html,
  replyTo,
}: {
  to: string | string[];
  subject: string;
  html: string;
  replyTo?: string;
}) {
  return resend.emails.send({
    from: process.env.RESEND_FROM_EMAIL!,
    to: Array.isArray(to) ? to : [to],
    subject,
    html,
    replyTo: replyTo ?? process.env.RESEND_REPLY_TO,
  });
}

// ─── Email Templates ────────────────────────────────────

export function quoteConfirmationEmail(data: {
  name: string;
  quoteId: string;
  material: string;
  quantity: number;
}) {
  return `
<!DOCTYPE html>
<html>
<body style="font-family: sans-serif; max-width: 600px; margin: 0 auto; padding: 20px; color: #333;">
  <div style="background: linear-gradient(135deg, #1a1a2e, #16213e); padding: 30px; border-radius: 12px; text-align: center; margin-bottom: 30px;">
    <h1 style="color: #00d4ff; margin: 0; font-size: 28px;">3Dx Studio</h1>
    <p style="color: #aaa; margin: 8px 0 0;">Quote Request Received</p>
  </div>
  <p>Hi <strong>${data.name}</strong>,</p>
  <p>We've received your quote request and our team will review it within <strong>24 hours</strong>.</p>
  <div style="background: #f8f9fa; border-left: 4px solid #00d4ff; padding: 16px; border-radius: 4px; margin: 20px 0;">
    <p style="margin: 0;"><strong>Quote ID:</strong> ${data.quoteId.slice(-8).toUpperCase()}</p>
    <p style="margin: 8px 0 0;"><strong>Material:</strong> ${data.material}</p>
    <p style="margin: 8px 0 0;"><strong>Quantity:</strong> ${data.quantity}</p>
  </div>
  <p>You can track your quote status in your <a href="${process.env.NEXT_PUBLIC_APP_URL}/dashboard" style="color: #00d4ff;">customer dashboard</a>.</p>
  <p style="color: #888; font-size: 14px; border-top: 1px solid #eee; padding-top: 16px; margin-top: 30px;">
    3Dx Studio · <a href="${process.env.NEXT_PUBLIC_APP_URL}" style="color: #00d4ff;">3dxstudio.com</a>
  </p>
</body>
</html>`;
}

export function orderStatusEmail(data: {
  name: string;
  orderId: string;
  status: string;
  message?: string;
}) {
  const statusLabels: Record<string, string> = {
    paid: "Payment Confirmed",
    printing: "Printing Started",
    post_processing: "Post-Processing",
    shipped: "Shipped",
    delivered: "Delivered",
  };
  return `
<!DOCTYPE html>
<html>
<body style="font-family: sans-serif; max-width: 600px; margin: 0 auto; padding: 20px; color: #333;">
  <div style="background: linear-gradient(135deg, #1a1a2e, #16213e); padding: 30px; border-radius: 12px; text-align: center; margin-bottom: 30px;">
    <h1 style="color: #00d4ff; margin: 0;">3Dx Studio</h1>
    <p style="color: #aaa; margin: 8px 0 0;">Order Update</p>
  </div>
  <p>Hi <strong>${data.name}</strong>,</p>
  <p>Your order status has been updated:</p>
  <div style="background: #f8f9fa; border-left: 4px solid #00d4ff; padding: 16px; border-radius: 4px; margin: 20px 0;">
    <p style="margin: 0;"><strong>Order:</strong> #${data.orderId.slice(-8).toUpperCase()}</p>
    <p style="margin: 8px 0 0;"><strong>Status:</strong> ${statusLabels[data.status] ?? data.status}</p>
    ${data.message ? `<p style="margin: 8px 0 0;">${data.message}</p>` : ""}
  </div>
  <a href="${process.env.NEXT_PUBLIC_APP_URL}/track/${data.orderId}" 
     style="display: inline-block; background: #00d4ff; color: #000; padding: 12px 24px; border-radius: 6px; text-decoration: none; font-weight: bold; margin: 16px 0;">
    Track Your Order
  </a>
</body>
</html>`;
}
