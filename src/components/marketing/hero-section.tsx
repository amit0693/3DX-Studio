import Link from "next/link";
import { Button } from "@/components/ui/button";
import { ArrowRight, Upload, Zap, Shield } from "lucide-react";

export function HeroSection() {
  return (
    <section className="relative overflow-hidden bg-gradient-to-br from-background via-background to-primary/5 py-24 md:py-32">
      {/* Grid background */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#80808012_1px,transparent_1px),linear-gradient(to_bottom,#80808012_1px,transparent_1px)] bg-[size:24px_24px]" />

      <div className="container relative mx-auto px-4 text-center">
        <div className="inline-flex items-center gap-2 rounded-full border border-primary/20 bg-primary/10 px-4 py-1.5 text-sm font-medium text-primary mb-8">
          <Zap className="h-3.5 w-3.5" />
          Fast Turnaround · Premium Quality · Any Material
        </div>

        <h1 className="mx-auto max-w-4xl text-4xl font-bold tracking-tight sm:text-6xl md:text-7xl mb-6">
          3D Printing{" "}
          <span className="bg-gradient-to-r from-primary to-cyan-400 bg-clip-text text-transparent">
            Made Simple
          </span>
        </h1>

        <p className="mx-auto max-w-2xl text-lg text-muted-foreground mb-10">
          Upload your 3D file, choose your material, and get a quote in minutes.
          We handle everything — from FDM to resin, prototypes to production runs.
        </p>

        <div className="flex flex-col sm:flex-row gap-4 justify-center mb-16">
          <Button size="lg" asChild className="gap-2">
            <Link href="/quote">
              Get Instant Quote <ArrowRight className="h-4 w-4" />
            </Link>
          </Button>
          <Button size="lg" variant="outline" asChild className="gap-2">
            <Link href="/upload">
              <Upload className="h-4 w-4" /> Upload Your File
            </Link>
          </Button>
        </div>

        {/* Trust badges */}
        <div className="flex flex-wrap justify-center gap-8 text-sm text-muted-foreground">
          {[
            { icon: Shield, text: "Secure file handling" },
            { icon: Zap, text: "Quotes within 24h" },
            { icon: ArrowRight, text: "Fast 3–7 day delivery" },
          ].map(({ icon: Icon, text }) => (
            <div key={text} className="flex items-center gap-2">
              <Icon className="h-4 w-4 text-primary" />
              {text}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
