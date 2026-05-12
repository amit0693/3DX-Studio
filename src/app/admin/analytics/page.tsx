import { redirect } from "next/navigation";
import { auth } from "@/lib/auth";
import { AdminNav } from "@/components/admin/admin-nav";
import { AnalyticsDashboard } from "@/components/admin/analytics-dashboard";

export const metadata = { title: "Analytics | Admin" };

export default async function AdminAnalyticsPage() {
  const session = await auth();
  if (!session || (session.user.role !== "admin" && session.user.role !== "staff")) redirect("/dashboard");
  return (
    <div className="flex h-screen bg-background">
      <AdminNav />
      <main className="flex-1 overflow-auto p-8">
        <h1 className="text-2xl font-bold mb-6">Analytics</h1>
        <AnalyticsDashboard />
      </main>
    </div>
  );
}
