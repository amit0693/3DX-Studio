import { notFound } from "next/navigation";
import { auth } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { Navbar } from "@/components/layout/navbar";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { formatDate, formatCurrency, ORDER_STATUS_LABELS, ORDER_STATUS_COLORS } from "@/lib/utils";
import { Package, CheckCircle, Truck, Printer, Wrench, FileText, Clock } from "lucide-react";

const STATUS_STEPS = [
  { key: "quote_requested", label: "Quote Requested", icon: FileText },
  { key: "reviewed", label: "Under Review", icon: Clock },
  { key: "quoted", label: "Quote Sent", icon: FileText },
  { key: "paid", label: "Payment Confirmed", icon: CheckCircle },
  { key: "printing", label: "Printing", icon: Printer },
  { key: "post_processing", label: "Post-Processing", icon: Wrench },
  { key: "shipped", label: "Shipped", icon: Truck },
  { key: "delivered", label: "Delivered", icon: Package },
];

const STATUS_ORDER = STATUS_STEPS.map(s => s.key);

export default async function TrackOrderPage({ params }: { params: { orderId: string } }) {
  const session = await auth();
  const order = await prisma.order.findUnique({
    where: { id: params.orderId },
    include: {
      statusLogs: { orderBy: { createdAt: "asc" } },
      file: true,
    },
  });

  if (!order) notFound();
  if (session?.user.role === "customer" && order.userId !== session.user.id) notFound();

  const currentIdx = STATUS_ORDER.indexOf(order.status);

  return (
    <>
      <Navbar />
      <main className="min-h-screen py-10">
        <div className="container mx-auto px-4 max-w-3xl">
          <div className="mb-8">
            <p className="text-muted-foreground text-sm mb-1">Order Tracking</p>
            <h1 className="text-2xl font-bold">#{order.orderNumber.slice(-8).toUpperCase()}</h1>
          </div>

          {/* Status Timeline */}
          <Card className="mb-6">
            <CardHeader><CardTitle className="text-base">Order Progress</CardTitle></CardHeader>
            <CardContent>
              <div className="space-y-4">
                {STATUS_STEPS.map(({ key, label, icon: Icon }, idx) => {
                  const done = idx <= currentIdx;
                  const active = idx === currentIdx;
                  return (
                    <div key={key} className="flex items-center gap-4">
                      <div className={`h-8 w-8 rounded-full flex items-center justify-center flex-shrink-0 transition-colors
                        ${done ? "bg-primary text-primary-foreground" : "bg-muted text-muted-foreground"}`}>
                        <Icon className="h-4 w-4" />
                      </div>
                      <p className={`text-sm font-medium ${active ? "text-primary" : done ? "" : "text-muted-foreground"}`}>
                        {label}
                        {active && <span className="ml-2 text-xs bg-primary/10 text-primary px-2 py-0.5 rounded-full">Current</span>}
                      </p>
                    </div>
                  );
                })}
              </div>
            </CardContent>
          </Card>

          {/* Order Details */}
          <Card className="mb-6">
            <CardHeader><CardTitle className="text-base">Order Details</CardTitle></CardHeader>
            <CardContent className="grid grid-cols-2 gap-3 text-sm">
              <div><p className="text-muted-foreground">Material</p><p className="font-medium">{order.material}</p></div>
              <div><p className="text-muted-foreground">Finish</p><p className="font-medium capitalize">{order.finish}</p></div>
              <div><p className="text-muted-foreground">Quantity</p><p className="font-medium">{order.quantity}</p></div>
              <div><p className="text-muted-foreground">Total</p><p className="font-medium">{formatCurrency(order.totalPrice)}</p></div>
              {order.trackingNumber && (
                <>
                  <div><p className="text-muted-foreground">Carrier</p><p className="font-medium">{order.shippingCarrier}</p></div>
                  <div><p className="text-muted-foreground">Tracking #</p><p className="font-medium font-mono text-xs">{order.trackingNumber}</p></div>
                </>
              )}
              <div><p className="text-muted-foreground">Ordered</p><p className="font-medium">{formatDate(order.createdAt)}</p></div>
            </CardContent>
          </Card>

          {/* Status Log */}
          {order.statusLogs.length > 0 && (
            <Card>
              <CardHeader><CardTitle className="text-base">History</CardTitle></CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {order.statusLogs.map((log) => (
                    <div key={log.id} className="flex gap-3 text-sm">
                      <p className="text-muted-foreground whitespace-nowrap">{formatDate(log.createdAt)}</p>
                      <p>
                        <span className={`text-xs px-2 py-0.5 rounded-full font-medium ${ORDER_STATUS_COLORS[log.status]}`}>
                          {ORDER_STATUS_LABELS[log.status]}
                        </span>
                        {log.note && <span className="ml-2 text-muted-foreground">{log.note}</span>}
                      </p>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          )}
        </div>
      </main>
    </>
  );
}
