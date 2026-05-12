"use client";

import { useState } from "react";
import { formatDate, formatCurrency } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { sendQuoteToCustomer } from "@/app/actions/quotes";
import { toast } from "@/hooks/use-toast";

interface Quote {
  id: string;
  status: string;
  material: string;
  quantity: number;
  totalPrice: any;
  createdAt: Date;
  user: { name: string | null; email: string };
  file: any;
}

export function AdminQuotesTable({ quotes }: { quotes: Quote[] }) {
  const [sending, setSending] = useState<string | null>(null);
  const [prices, setPrices] = useState<Record<string, string>>({});

  const handleSendQuote = async (quoteId: string) => {
    const unitPrice = parseFloat(prices[quoteId]);
    if (!unitPrice || isNaN(unitPrice)) {
      toast({ title: "Enter a valid unit price", variant: "destructive" });
      return;
    }
    setSending(quoteId);
    const result = await sendQuoteToCustomer({ quoteId, unitPrice });
    setSending(null);
    if (result.error) {
      toast({ title: "Error", description: result.error, variant: "destructive" });
    } else {
      toast({ title: "Quote sent to customer!" });
    }
  };

  const STATUS_COLORS: Record<string, string> = {
    pending: "bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-200",
    sent: "bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-200",
    accepted: "bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200",
    rejected: "bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-200",
  };

  return (
    <div className="space-y-3">
      {quotes.map((q) => (
        <Card key={q.id}>
          <CardContent className="p-4 flex flex-col md:flex-row md:items-center gap-4">
            <div className="flex-1">
              <div className="flex items-center gap-2 mb-1">
                <span className={`text-xs px-2 py-0.5 rounded-full font-medium capitalize ${STATUS_COLORS[q.status] ?? ""}`}>
                  {q.status}
                </span>
                <span className="text-xs text-muted-foreground">{formatDate(q.createdAt)}</span>
              </div>
              <p className="font-medium">{q.user.name ?? q.user.email}</p>
              <p className="text-sm text-muted-foreground">{q.material} × {q.quantity}</p>
              {q.file && <p className="text-xs text-muted-foreground mt-1">📎 {q.file.originalName}</p>}
            </div>
            {q.status === "pending" && (
              <div className="flex items-center gap-2">
                <input
                  type="number"
                  placeholder="Unit price $"
                  step="0.01"
                  className="w-28 rounded-md border border-input bg-background px-3 py-1.5 text-sm"
                  value={prices[q.id] ?? ""}
                  onChange={(e) => setPrices(p => ({ ...p, [q.id]: e.target.value }))}
                />
                <Button
                  size="sm"
                  onClick={() => handleSendQuote(q.id)}
                  disabled={sending === q.id}
                >
                  {sending === q.id ? "Sending..." : "Send Quote"}
                </Button>
              </div>
            )}
            {q.totalPrice && (
              <p className="font-bold">{formatCurrency(q.totalPrice)}</p>
            )}
          </CardContent>
        </Card>
      ))}
    </div>
  );
}
