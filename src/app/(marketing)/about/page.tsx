import { Metadata } from "next";
import { Navbar } from "@/components/layout/navbar";
import { Footer } from "@/components/layout/footer";
import { Button } from "@/components/ui/button";
import Link from "next/link";

export const metadata: Metadata = { title: "About Us", description: "Learn about 3Dx Studio — our mission, team, and capabilities." };

export default function AboutPage() {
  return (
    <>
      <Navbar />
      <main>
        <section className="py-20 bg-gradient-to-br from-background to-primary/5">
          <div className="container mx-auto px-4 max-w-3xl text-center">
            <h1 className="text-4xl font-bold mb-6">Built by makers, for makers</h1>
            <p className="text-lg text-muted-foreground">
              3Dx Studio was founded by engineers who got tired of slow turnarounds, hidden pricing, and poor communication from 3D printing services. We built the platform we always wanted.
            </p>
          </div>
        </section>
        <section className="py-16">
          <div className="container mx-auto px-4 max-w-4xl">
            <div className="grid md:grid-cols-3 gap-8 mb-16">
              {[
                { value: "2,000+", label: "Parts printed" },
                { value: "98%", label: "On-time delivery" },
                { value: "4.9★", label: "Average rating" },
              ].map(({ value, label }) => (
                <div key={label} className="text-center">
                  <p className="text-4xl font-bold text-primary mb-2">{value}</p>
                  <p className="text-muted-foreground">{label}</p>
                </div>
              ))}
            </div>
            <div className="prose prose-neutral dark:prose-invert max-w-none">
              <h2>Our Mission</h2>
              <p>To make professional 3D printing accessible to everyone — from solo makers to Fortune 500 engineering teams — with transparent pricing, fast turnarounds, and obsessive quality control.</p>
              <h2>Our Capabilities</h2>
              <p>We operate a fleet of FDM and resin printers, with material options spanning PLA to carbon fiber composites. Every print is inspected before shipping.</p>
            </div>
            <div className="mt-10 text-center">
              <Button asChild size="lg"><Link href="/quote">Start Your Project</Link></Button>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
