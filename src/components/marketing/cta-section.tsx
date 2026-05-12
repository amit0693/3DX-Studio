import Link from "next/link";
import { Button } from "@/components/ui/button";
import { ArrowRight } from "lucide-react";

export function CTASection() {
  return (
    <section className="py-24 bg-gradient-to-br from-primary/10 via-primary/5 to-background">
      <div className="container mx-auto px-4 text-center">
        <h2 className="text-3xl md:text-4xl font-bold mb-4">
          Ready to bring your idea to life?
        </h2>
        <p className="text-muted-foreground max-w-lg mx-auto mb-8">
          Upload your 3D file today and get a competitive quote within 24 hours.
        </p>
        <Button size="lg" asChild className="gap-2">
          <Link href="/quote">
            Start Your Project <ArrowRight className="h-4 w-4" />
          </Link>
        </Button>
      </div>
    </section>
  );
}
