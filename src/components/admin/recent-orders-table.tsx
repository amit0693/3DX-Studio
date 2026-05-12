"use client";

import { formatCurrency, formatDate, ORDER_STATUS_LABELS, ORDER_STATUS_COLORS } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import Link from "next/link";

interface Order {
  id: string;
  orderNumber: string;
  status: string;
  material: string;
  quantity: number;
  totalPrice: any;
  createdAt: Date;
  user: { name: string | null; email: string };
}

export function RecentOrdersTable({ orders }: { orders: Order[] }) {
  if (orders.length === 0) {
    return <p className="text-center text-muted-foreground py-10">No orders yet.</p>;
  }

  return (
    <div className="overflow-x-auto">
      <table className="w-full text-sm">
        <thead>
          <tr className="border-b border-border bg-muted/30">
            <th className="text-left px-4 py-3 font-medium text-muted-foreground">Order</th>
            <th className="text-left px-4 py-3 font-medium text-muted-foreground">Customer</th>
            <th className="text-left px-4 py-3 font-medium text-muted-foreground">Material</th>
            <th className="text-left px-4 py-3 font-medium text-muted-foreground">Status</th>
            <th className="text-right px-4 py-3 font-medium text-muted-foreground">Total</th>
            <th className="text-right px-4 py-3 font-medium text-muted-foreground">Date</th>
            <th className="px-4 py-3" />
          </tr>
        </thead>
        <tbody>
          {orders.map((order) => (
            <tr key={order.id} className="border-b border-border hover:bg-muted/20 transition-colors">
              <td className="px-4 py-3 font-mono font-medium">
                #{order.orderNumber.slice(-8).toUpperCase()}
              </td>
              <td className="px-4 py-3">
                <p className="font-medium">{order.user.name ?? "—"}</p>
                <p className="text-xs text-muted-foreground">{order.user.email}</p>
              </td>
              <td className="px-4 py-3">{order.material} × {order.quantity}</td>
              <td className="px-4 py-3">
                <span className={`text-xs px-2 py-1 rounded-full font-medium ${ORDER_STATUS_COLORS[order.status]}`}>
                  {ORDER_STATUS_LABELS[order.status]}
                </span>
              </td>
              <td className="px-4 py-3 text-right font-semibold">
                {formatCurrency(order.totalPrice)}
              </td>
              <td className="px-4 py-3 text-right text-muted-foreground">
                {formatDate(order.createdAt)}
              </td>
              <td className="px-4 py-3 text-right">
                <Button size="sm" variant="ghost" asChild>
                  <Link href={`/admin/orders/${order.id}`}>Manage</Link>
                </Button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
