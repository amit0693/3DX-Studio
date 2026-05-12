import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Layers, Droplets, Cpu, Package } from "lucide-react";

const services = [
  {
    icon: Layers,
    title: "FDM Printing",
    description: "Fused Deposition Modeling — ideal for functional prototypes and end-use parts in PLA, ABS, PETG, TPU.",
    href: "/services#fdm",
  },
  {
    icon: Droplets,
    title: "Resin / SLA",
    description: "Stereolithography for high-detail parts, miniatures, and smooth-surface models.",
    href: "/services#sla",
  },
  {
    icon: Cpu,
    title: "Engineering Materials",
    description: "Nylon, ASA, carbon fiber composites for demanding mechanical applications.",
    href: "/services#engineering",
  },
  {
    icon: Package,
    title: "Post-Processing",
    description: "Sanding, priming, painting, and assembly. Delivery-ready finished parts.",
    href: "/services#post",
  },
];

export function ServicesSection() {
  return (
    <section className="py-20 bg-muted/20">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold mb-3">What We Offer</h2>
          <p className="text-muted-foreground max-w-xl mx-auto">
            From rapid prototyping to production runs — we've got the process and materials for every project.
          </p>
        </div>
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {services.map((s) => (
            <Link key={s.title} href={s.href}
              className="group rounded-xl border border-border bg-card p-6 hover:border-primary/50 hover:shadow-lg hover:shadow-primary/5 transition-all duration-300">
              <s.icon className="h-10 w-10 text-primary mb-4 group-hover:scale-110 transition-transform" />
              <h3 className="font-semibold text-lg mb-2">{s.title}</h3>
              <p className="text-sm text-muted-foreground">{s.description}</p>
            </Link>
          ))}
        </div>
        <div className="text-center mt-10">
          <Button variant="outline" asChild>
            <Link href="/services">View All Services</Link>
          </Button>
        </div>
      </div>
    </section>
  );
}
