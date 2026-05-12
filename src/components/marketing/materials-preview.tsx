import Link from "next/link";
import { Button } from "@/components/ui/button";

const materials = [
  { name: "PLA", desc: "Easy, eco-friendly", price: "from $2/cm³", color: "from-green-500/20 to-emerald-500/20" },
  { name: "ABS", desc: "Tough & heat-resistant", price: "from $2.50/cm³", color: "from-blue-500/20 to-cyan-500/20" },
  { name: "PETG", desc: "Flexible & strong", price: "from $3/cm³", color: "from-purple-500/20 to-violet-500/20" },
  { name: "Resin", desc: "Ultra-high detail", price: "from $4/cm³", color: "from-orange-500/20 to-amber-500/20" },
  { name: "Nylon", desc: "Engineering grade", price: "from $5/cm³", color: "from-slate-500/20 to-gray-500/20" },
  { name: "Carbon Fiber", desc: "Lightweight & rigid", price: "from $8/cm³", color: "from-red-500/20 to-rose-500/20" },
];

export function MaterialsPreview() {
  return (
    <section className="py-20 bg-muted/20">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold mb-3">Materials We Print</h2>
          <p className="text-muted-foreground max-w-xl mx-auto">
            Choose from 10+ materials — from beginner-friendly PLA to aerospace-grade carbon fiber composites.
          </p>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
          {materials.map((m) => (
            <div key={m.name}
              className={`rounded-xl border border-border bg-gradient-to-br ${m.color} p-5 text-center hover:border-primary/50 transition-colors`}>
              <h3 className="font-bold mb-1">{m.name}</h3>
              <p className="text-xs text-muted-foreground mb-2">{m.desc}</p>
              <p className="text-xs font-medium text-primary">{m.price}</p>
            </div>
          ))}
        </div>
        <div className="text-center mt-10">
          <Button variant="outline" asChild>
            <Link href="/materials">Full Pricing Guide</Link>
          </Button>
        </div>
      </div>
    </section>
  );
}
