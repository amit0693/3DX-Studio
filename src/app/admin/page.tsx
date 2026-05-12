import { redirect } from "next/navigation";
import { auth } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { formatCurrency, ORDER_STATUS_LABELS, ORDER_STATUS_COLORS } from "@/lib/utils";
import { Package, Users, DollarSign, Clock, TrendingUp } from "lucide-react";
import { AdminNav } from "@/components/admin/admin-nav";
import { RecentOrdersTable } from "@/components/admin/recent-orders-table";

export const metadata = { title: "Admin Dashboard" };
export const revalidate = 60;

export default async function AdminDashboardPage() {
  const session = await auth();
  if (!session || (session.user.role !== "admin" && session.user.role !== "staff")) {
    redirect("/dashboard");
  }

  const thirtyDaysAgo = new Date(Date.now() - 30 * 24 * 60 * 60 * 1000);

  const [stats, pendingQuotes, recentOrders] = await Promise.all([
    Promise.all([
      prisma.order.count(),
      prisma.order.aggregate({
        where: { status: { in: ["paid","printing","post_processing","shipped","delivered"] } },
        _sum: { totalPrice: true },
      }),
      prisma.user.count({ where: { createdAt: { gte: thirtyDaysAgo } } }),
      prisma.order.count({ where: { status: { notIn: ["delivered","cancelled"] } } }),
    ]),
    prisma.quote.count({ where: { status: "pending" } }),
    prisma.order.findMany({
      orderBy: { createdAt: "desc" },
      take: 10,
      include: { user: true, file: true },
    }),
  ]);

  const [totalOrders, revenue, newCustomers, activeOrders] = stats;

  return (
    <div className="flex h-screen bg-background">
      <AdminNav />
      <main className="flex-1 overflow-auto">
        <div className="p-8">
          <div className="mb-8">
            <h1 className="text-2xl font-bold">Admin Dashboard</h1>
            <p className="text-muted-foreground text-sm mt-1">Overview of your 3D printing operations</p>
          </div>

          {/* KPI Cards */}
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
            {[
              { icon: DollarSign, label: "Total Revenue", value: formatCurrency(Number(revenue._sum.totalPrice ?? 0)), sub: "All time" },
              { icon: Package, label: "Total Orders", value: totalOrders, sub: `${activeOrders} active` },
              { icon: Users, label: "New Customers", value: newCustomers, sub: "Last 30 days" },
              { icon: Clock, label: "Pending Quotes", value: pendingQuotes, sub: "Need review" },
            ].map(({ icon: Icon, label, value, sub }) => (
              <Card key={label}>
                <CardContent className="p-5">
                  <div className="flex items-center justify-between mb-3">
                    <p className="text-sm text-muted-foreground">{label}</p>
                    <div className="h-9 w-9 rounded-lg bg-primary/10 flex items-center justify-center">
                      <Icon className="h-4 w-4 text-primary" />
                    </div>
                  </div>
                  <p className="text-2xl font-bold">{value}</p>
                  <p className="text-xs text-muted-foreground mt-1">{sub}</p>
                </CardContent>
              </Card>
            ))}
          </div>

          {/* Recent Orders */}
          <Card>
            <CardHeader className="flex-row items-center justify-between">
              <CardTitle>Recent Orders</CardTitle>
            </CardHeader>
            <CardContent className="p-0">
              <RecentOrdersTable orders={recentOrders} />
            </CardContent>
          </Card>
        </div>
      </main>
    </div>
  );
}
