import { Metadata } from "next";
import { Navbar } from "@/components/layout/navbar";
import { Footer } from "@/components/layout/footer";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import { Layers, Droplets, Cpu, Package, ArrowRight } from "lucide-react";

export const metadata: Metadata = {
  title: "Services",
  description: "Professional 3D printing services — FDM, SLA resin, engineering materials, and post-processing.",
};

const services = [
  {
    id: "fdm",
    icon: Layers,
    title: "FDM / FFF Printing",
    description: "Fused Deposition Modeling is our most popular process — perfect for functional prototypes, enclosures, jigs, and end-use parts.",
    materials: ["PLA", "ABS", "PETG", "TPU", "ASA"],
    leadTime: "2–4 business days",
    layerHeight: "0.1mm – 0.3mm",
    maxBuild: "300 × 300 × 350mm",
  },
  {
    id: "sla",
    icon: Droplets,
    title: "SLA / Resin Printing",
    description: "Stereolithography delivers ultra-high-detail prints with smooth surfaces. Ideal for miniatures, jewelry masters, dental models, and display pieces.",
    materials: ["Standard Resin", "ABS-Like Resin", "Flexible Resin"],
    leadTime: "3–5 business days",
    layerHeight: "0.025mm – 0.1mm",
    maxBuild: "192 × 120 × 260mm",
  },
  {
    id: "engineering",
    icon: Cpu,
    title: "Engineering Materials",
    description: "High-performance printing in Nylon, ASA, and carbon fiber composites for demanding mechanical, automotive, and industrial applications.",
    materials: ["Nylon PA12", "ASA", "Carbon Fiber PLA", "Metal PLA"],
    leadTime: "4–7 business days",
    layerHeight: "0.15mm – 0.25mm",
    maxBuild: "300 × 300 × 350mm",
  },
  {
    id: "post",
    icon: Package,
    title: "Post-Processing",
    description: "Finishing services to transform raw prints into professional, delivery-ready parts.",
    materials: ["Sanding", "Priming", "Painting", "Assembly"],
    leadTime: "+1–3 days",
    layerHeight: "—",
    maxBuild: "—",
  },
];

export default function ServicesPage() {
  return (
    <>
      <Navbar />
      <main>
        <section className="py-16 bg-gradient-to-br from-background to-primary/5">
          <div className="container mx-auto px-4 text-center">
            <h1 className="text-4xl font-bold mb-4">Our Services</h1>
            <p className="text-muted-foreground max-w-xl mx-auto">From rapid prototyping to production runs — every process, every material.</p>
          </div>
        </section>
        <section className="py-16">
          <div className="container mx-auto px-4 space-y-12">
            {services.map(({ id, icon: Icon, title, description, materials, leadTime, layerHeight, maxBuild }) => (
              <div key={id} id={id} className="grid md:grid-cols-2 gap-8 rounded-2xl border border-border p-8">
                <div>
                  <div className="h-12 w-12 rounded-xl bg-primary/10 flex items-center justify-center mb-4">
                    <Icon className="h-6 w-6 text-primary" />
                  </div>
                  <h2 className="text-2xl font-bold mb-3">{title}</h2>
                  <p className="text-muted-foreground mb-6">{description}</p>
                  <div className="flex flex-wrap gap-2 mb-6">
                    {materials.map(m => (
                      <span key={m} className="text-xs bg-primary/10 text-primary px-3 py-1 rounded-full">{m}</span>
                    ))}
                  </div>
                  <Button asChild>
                    <Link href="/quote" className="gap-2">Get a Quote <ArrowRight className="h-4 w-4" /></Link>
                  </Button>
                </div>
                <div className="bg-muted/30 rounded-xl p-6 space-y-4">
                  <h3 className="font-semibold mb-3">Specifications</h3>
                  {[
                    ["Lead Time", leadTime],
                    ["Layer Height", layerHeight],
                    ["Max Build Size", maxBuild],
                  ].map(([k, v]) => (
                    <div key={k} className="flex justify-between border-b border-border pb-3 last:border-0">
                      <span className="text-sm text-muted-foreground">{k}</span>
                      <span className="text-sm font-medium">{v}</span>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
