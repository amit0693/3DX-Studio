import { redirect } from "next/navigation";
import { auth } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { Navbar } from "@/components/layout/navbar";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { formatCurrency, formatDate, ORDER_STATUS_LABELS, ORDER_STATUS_COLORS } from "@/lib/utils";
import Link from "next/link";
import { Package, FileText, Clock, CheckCircle } from "lucide-react";

export const metadata = { title: "Dashboard" };

export default async function DashboardPage() {
  const session = await auth();
  if (!session) redirect("/login");

  const [orders, quotes] = await Promise.all([
    prisma.order.findMany({
      where: { userId: session.user.id },
      orderBy: { createdAt: "desc" },
      take: 10,
      include: { file: true },
    }),
    prisma.quote.findMany({
      where: { userId: session.user.id, order: null },
      orderBy: { createdAt: "desc" },
      take: 5,
    }),
  ]);

  const stats = {
    total: orders.length,
    active: orders.filter(o => !["delivered","cancelled"].includes(o.status)).length,
    delivered: orders.filter(o => o.status === "delivered").length,
    pendingQuotes: quotes.filter(q => q.status === "pending").length,
  };

  return (
    <>
      <Navbar />
      <main className="min-h-screen py-8">
        <div className="container mx-auto px-4">
          <div className="mb-8 flex items-center justify-between">
            <div>
              <h1 className="text-2xl font-bold">Welcome back, {session.user.name?.split(" ")[0]}</h1>
              <p className="text-muted-foreground text-sm mt-1">Manage your orders and quotes</p>
            </div>
            <Button asChild><Link href="/quote">New Quote</Link></Button>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
            {[
              { icon: Package, label: "Total Orders", value: stats.total },
              { icon: Clock, label: "Active", value: stats.active },
              { icon: CheckCircle, label: "Delivered", value: stats.delivered },
              { icon: FileText, label: "Open Quotes", value: stats.pendingQuotes },
            ].map(({ icon: Icon, label, value }) => (
              <Card key={label}>
                <CardContent className="p-4 flex items-center gap-3">
                  <div className="h-10 w-10 rounded-lg bg-primary/10 flex items-center justify-center">
                    <Icon className="h-5 w-5 text-primary" />
                  </div>
                  <div>
                    <p className="text-2xl font-bold">{value}</p>
                    <p className="text-xs text-muted-foreground">{label}</p>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>

          {/* Orders */}
          <Card>
            <CardHeader className="flex-row items-center justify-between">
              <CardTitle>Recent Orders</CardTitle>
              <Button variant="ghost" size="sm" asChild>
                <Link href="/dashboard/orders">View all</Link>
              </Button>
            </CardHeader>
            <CardContent>
              {orders.length === 0 ? (
                <div className="text-center py-10 text-muted-foreground">
                  <Package className="h-10 w-10 mx-auto mb-3 opacity-30" />
                  <p>No orders yet.</p>
                  <Button className="mt-4" asChild><Link href="/quote">Get Your First Quote</Link></Button>
                </div>
              ) : (
                <div className="space-y-3">
                  {orders.map((order) => (
                    <div key={order.id}
                      className="flex items-center justify-between p-4 rounded-lg border border-border hover:bg-muted/30 transition-colors">
                      <div>
                        <p className="font-medium text-sm">#{order.orderNumber.slice(-8).toUpperCase()}</p>
                        <p className="text-xs text-muted-foreground">{formatDate(order.createdAt)}</p>
                      </div>
                      <div className="text-center hidden md:block">
                        <p className="text-sm font-medium">{order.material} · Qty {order.quantity}</p>
                      </div>
                      <div className="text-right flex items-center gap-3">
                        <span className={`text-xs px-2 py-1 rounded-full font-medium ${ORDER_STATUS_COLORS[order.status]}`}>
                          {ORDER_STATUS_LABELS[order.status]}
                        </span>
                        <p className="font-semibold text-sm hidden md:block">
                          {formatCurrency(order.totalPrice)}
                        </p>
                        <Button size="sm" variant="ghost" asChild>
                          <Link href={`/track/${order.id}`}>Track</Link>
                        </Button>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </CardContent>
          </Card>
        </div>
      </main>
    </>
  );
}
