import { Metadata } from "next";
import { Navbar } from "@/components/layout/navbar";
import { Footer } from "@/components/layout/footer";
import { Button } from "@/components/ui/button";
import { prisma } from "@/lib/prisma";
import { formatCurrency } from "@/lib/utils";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Materials & Pricing",
  description: "Transparent pricing for all 3D printing materials. PLA, ABS, PETG, Resin, Nylon, Carbon Fiber and more.",
};

export const revalidate = 3600;

const MATERIAL_DETAILS: Record<string, { desc: string; pros: string[]; use: string }> = {
  PLA: { desc: "Easy to print, eco-friendly, great for most applications", pros: ["Low cost", "Many colors", "Good detail"], use: "Prototypes, displays, décor" },
  ABS: { desc: "Tough, impact-resistant, slightly flexible", pros: ["Heat resistant", "Sandable", "Durable"], use: "Functional parts, automotive" },
  PETG: { desc: "Combines strength of ABS with ease of PLA", pros: ["Food-safe", "Transparent options", "Chemical resistant"], use: "Bottles, mechanical parts" },
  TPU: { desc: "Flexible, rubber-like material", pros: ["Flexible", "Impact-absorbing", "Wear resistant"], use: "Phone cases, gaskets, grips" },
  NYLON: { desc: "Engineering-grade polyamide for demanding applications", pros: ["High strength", "Low friction", "Lightweight"], use: "Gears, bearings, industrial" },
  CARBON_FIBER: { desc: "Carbon fiber composite for lightweight rigid parts", pros: ["Very stiff", "Lightweight", "Premium look"], use: "Aerospace, automotive, sports" },
  RESIN_STANDARD: { desc: "High-detail resin for smooth surfaces", pros: ["Ultra-fine detail", "Smooth finish", "Rigid"], use: "Miniatures, jewelry, display" },
  METAL_PLA: { desc: "Metal-filled PLA with metallic appearance", pros: ["Metal look", "Heavy feel", "Polishable"], use: "Trophies, art pieces, replicas" },
};

export default async function MaterialsPage() {
  const pricing = await prisma.material_Pricing.findMany({ where: { isActive: true } });

  return (
    <>
      <Navbar />
      <main>
        <section className="py-16 bg-gradient-to-br from-background to-primary/5">
          <div className="container mx-auto px-4 text-center">
            <h1 className="text-4xl font-bold mb-4">Materials & Pricing</h1>
            <p className="text-muted-foreground max-w-xl mx-auto">
              Transparent, competitive pricing. All prices shown per cm³. Final price calculated from your file's volume × quantity.
            </p>
          </div>
        </section>

        <section className="py-16">
          <div className="container mx-auto px-4">
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {pricing.map((p) => {
                const detail = MATERIAL_DETAILS[p.material] ?? { desc: "", pros: [], use: "" };
                return (
                  <div key={p.material}
                    className="rounded-xl border border-border bg-card p-6 hover:border-primary/50 transition-colors">
                    <div className="flex items-center justify-between mb-3">
                      <h3 className="font-bold text-lg">{p.material.replace(/_/g, " ")}</h3>
                      <span className="text-primary font-semibold">{formatCurrency(Number(p.pricePerCm3))}/cm³</span>
                    </div>
                    <p className="text-sm text-muted-foreground mb-4">{detail.desc}</p>
                    <div className="mb-4">
                      <p className="text-xs font-medium text-muted-foreground mb-2">BEST FOR</p>
                      <p className="text-sm">{detail.use}</p>
                    </div>
                    <div className="flex flex-wrap gap-1.5 mb-4">
                      {detail.pros.map(pro => (
                        <span key={pro} className="text-xs bg-muted px-2 py-0.5 rounded-full">{pro}</span>
                      ))}
                    </div>
                    <div className="text-xs text-muted-foreground border-t border-border pt-3 flex justify-between">
                      <span>Min. order: {formatCurrency(Number(p.minPrice))}</span>
                      <span>Lead: {p.leadDays}+ days</span>
                    </div>
                  </div>
                );
              })}
            </div>

            <div className="mt-12 rounded-xl border border-border bg-primary/5 p-8 text-center">
              <h2 className="text-xl font-bold mb-3">Not sure what material to use?</h2>
              <p className="text-muted-foreground mb-6">Tell us about your project and we'll recommend the best material and finish.</p>
              <Button asChild size="lg"><Link href="/quote">Get Expert Advice</Link></Button>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
