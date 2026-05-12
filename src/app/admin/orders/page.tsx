import { redirect } from "next/navigation";
import { auth } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { AdminNav } from "@/components/admin/admin-nav";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { RecentOrdersTable } from "@/components/admin/recent-orders-table";

export const metadata = { title: "Orders | Admin" };
export const revalidate = 30;

export default async function AdminOrdersPage() {
  const session = await auth();
  if (!session || (session.user.role !== "admin" && session.user.role !== "staff")) redirect("/dashboard");

  const orders = await prisma.order.findMany({
    orderBy: { createdAt: "desc" },
    take: 50,
    include: { user: true, file: true },
  });

  return (
    <div className="flex h-screen bg-background">
      <AdminNav />
      <main className="flex-1 overflow-auto p-8">
        <h1 className="text-2xl font-bold mb-6">All Orders</h1>
        <Card>
          <CardContent className="p-0">
            <RecentOrdersTable orders={orders} />
          </CardContent>
        </Card>
      </main>
    </div>
  );
}
