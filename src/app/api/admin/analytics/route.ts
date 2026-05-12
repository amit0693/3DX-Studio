import { NextResponse } from "next/server";
import { auth } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { cacheGetOrSet } from "@/lib/redis";

export async function GET() {
  const session = await auth();
  if (!session || (session.user.role !== "admin" && session.user.role !== "staff")) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 403 });
  }

  const data = await cacheGetOrSet(
    "admin:analytics",
    async () => {
      const thirtyDaysAgo = new Date(Date.now() - 30 * 24 * 60 * 60 * 1000);

      const [
        totalOrders,
        totalRevenue,
        activeOrders,
        newCustomers,
        ordersByStatus,
        revenueByDay,
      ] = await Promise.all([
        prisma.order.count(),
        prisma.order.aggregate({
          where: { status: { in: ["paid", "printing", "post_processing", "shipped", "delivered"] } },
          _sum: { totalPrice: true },
        }),
        prisma.order.count({
          where: { status: { notIn: ["delivered", "cancelled"] } },
        }),
        prisma.user.count({ where: { createdAt: { gte: thirtyDaysAgo } } }),
        prisma.order.groupBy({
          by: ["status"],
          _count: true,
        }),
        prisma.order.groupBy({
          by: ["createdAt"],
          where: { createdAt: { gte: thirtyDaysAgo } },
          _sum: { totalPrice: true },
          _count: true,
        }),
      ]);

      return {
        totalOrders,
        totalRevenue: Number(totalRevenue._sum.totalPrice ?? 0),
        activeOrders,
        newCustomers,
        ordersByStatus: ordersByStatus.map(o => ({ status: o.status, count: o._count })),
        revenueByDay: revenueByDay.slice(0, 30),
      };
    },
    300 // 5 min cache
  );

  return NextResponse.json(data);
}
