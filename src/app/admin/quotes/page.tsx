import { redirect } from "next/navigation";
import { auth } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { AdminNav } from "@/components/admin/admin-nav";
import { AdminQuotesTable } from "@/components/admin/admin-quotes-table";

export const metadata = { title: "Quotes | Admin" };
export const revalidate = 30;

export default async function AdminQuotesPage() {
  const session = await auth();
  if (!session || (session.user.role !== "admin" && session.user.role !== "staff")) redirect("/dashboard");

  const quotes = await prisma.quote.findMany({
    orderBy: { createdAt: "desc" },
    take: 50,
    include: { user: true, file: true },
  });

  return (
    <div className="flex h-screen bg-background">
      <AdminNav />
      <main className="flex-1 overflow-auto p-8">
        <h1 className="text-2xl font-bold mb-6">Quote Requests</h1>
        <AdminQuotesTable quotes={quotes} />
      </main>
    </div>
  );
}
