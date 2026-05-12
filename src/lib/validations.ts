import { z } from "zod";

export const quoteSchema = z.object({
  material: z.enum(["PLA","ABS","PETG","TPU","ASA","NYLON","RESIN_STANDARD","RESIN_ABS_LIKE","CARBON_FIBER","METAL_PLA"]),
  finish: z.enum(["raw","sanded","primed","painted","polished"]),
  quantity: z.coerce.number().int().min(1).max(1000),
  color: z.string().max(50).optional(),
  notes: z.string().max(2000).optional(),
  fileId: z.string().cuid().optional(),
});

export const contactSchema = z.object({
  name: z.string().min(2).max(100),
  email: z.string().email(),
  subject: z.string().max(200).optional(),
  message: z.string().min(10).max(5000),
});

export const newsletterSchema = z.object({
  email: z.string().email(),
});

export const orderStatusSchema = z.object({
  orderId: z.string().cuid(),
  status: z.enum(["quote_requested","reviewed","quoted","paid","printing","post_processing","shipped","delivered","cancelled"]),
  note: z.string().max(500).optional(),
});

export const sendQuoteSchema = z.object({
  quoteId: z.string().cuid(),
  unitPrice: z.coerce.number().positive(),
  notes: z.string().max(2000).optional(),
  validDays: z.coerce.number().int().min(1).max(90).default(30),
});

export type QuoteInput = z.infer<typeof quoteSchema>;
export type ContactInput = z.infer<typeof contactSchema>;
export type NewsletterInput = z.infer<typeof newsletterSchema>;
export type OrderStatusInput = z.infer<typeof orderStatusSchema>;
export type SendQuoteInput = z.infer<typeof sendQuoteSchema>;
