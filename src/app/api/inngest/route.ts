import { serve } from "inngest/next";
import { inngest } from "@/inngest/client";
import {
  onQuoteCreated,
  onQuoteSent,
  onOrderPaid,
  onOrderStatusUpdated,
  sendAbandonedQuoteReminder,
  sendMonthlyReport,
} from "@/inngest/functions";

export const { GET, POST, PUT } = serve({
  client: inngest,
  functions: [
    onQuoteCreated,
    onQuoteSent,
    onOrderPaid,
    onOrderStatusUpdated,
    sendAbandonedQuoteReminder,
    sendMonthlyReport,
  ],
});
