"use client";

import { useEffect, useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { formatCurrency } from "@/lib/utils";
import { TrendingUp, Package, Users, Clock } from "lucide-react";

interface Analytics {
  totalOrders: number;
  totalRevenue: number;
  activeOrders: number;
  newCustomers: number;
  ordersByStatus: Array<{ status: string; count: number }>;
}

export function AnalyticsDashboard() {
  const [data, setData] = useState<Analytics | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch("/api/admin/analytics")
      .then(r => r.json())
      .then(setData)
      .finally(() => setLoading(false));
  }, []);

  if (loading) return <div className="text-muted-foreground">Loading analytics...</div>;
  if (!data) return <div className="text-destructive">Failed to load analytics.</div>;

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {[
          { icon: TrendingUp, label: "Total Revenue", value: formatCurrency(data.totalRevenue) },
          { icon: Package, label: "Total Orders", value: data.totalOrders },
          { icon: Clock, label: "Active Orders", value: data.activeOrders },
          { icon: Users, label: "New Customers (30d)", value: data.newCustomers },
        ].map(({ icon: Icon, label, value }) => (
          <Card key={label}>
            <CardContent className="p-5">
              <div className="flex items-center justify-between mb-2">
                <p className="text-sm text-muted-foreground">{label}</p>
                <Icon className="h-4 w-4 text-primary" />
              </div>
              <p className="text-2xl font-bold">{value}</p>
            </CardContent>
          </Card>
        ))}
      </div>

      <Card>
        <CardHeader><CardTitle className="text-base">Orders by Status</CardTitle></CardHeader>
        <CardContent>
          <div className="space-y-3">
            {data.ordersByStatus.map(({ status, count }) => {
              const pct = data.totalOrders > 0 ? (count / data.totalOrders) * 100 : 0;
              return (
                <div key={status}>
                  <div className="flex justify-between text-sm mb-1">
                    <span className="capitalize">{status.replace("_", " ")}</span>
                    <span className="font-medium">{count}</span>
                  </div>
                  <div className="h-2 bg-muted rounded-full overflow-hidden">
                    <div className="h-full bg-primary rounded-full" style={{ width: `${pct}%` }} />
                  </div>
                </div>
              );
            })}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
