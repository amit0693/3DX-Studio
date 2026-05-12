const testimonials = [
  {
    name: "Sarah Chen",
    company: "Design Studio",
    content: "3Dx Studio delivered our architectural models with incredible precision. Turnaround was faster than expected!",
    rating: 5,
  },
  {
    name: "Marcus Rodriguez",
    company: "Hardware Startup",
    content: "Used them for 50+ prototype iterations. Consistent quality, fair pricing, and excellent communication throughout.",
    rating: 5,
  },
  {
    name: "Dr. Emily Walsh",
    company: "Research Lab",
    content: "The engineering-grade materials and post-processing options make 3Dx Studio our go-to for functional parts.",
    rating: 5,
  },
];

export function TestimonialsSection() {
  return (
    <section className="py-20">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold mb-3">Trusted by Makers & Engineers</h2>
        </div>
        <div className="grid md:grid-cols-3 gap-6">
          {testimonials.map((t) => (
            <div key={t.name} className="rounded-xl border border-border bg-card p-6">
              <div className="flex gap-0.5 mb-4">
                {Array(t.rating).fill(0).map((_, i) => (
                  <span key={i} className="text-primary text-lg">★</span>
                ))}
              </div>
              <p className="text-sm text-muted-foreground mb-4">"{t.content}"</p>
              <div>
                <p className="font-semibold text-sm">{t.name}</p>
                <p className="text-xs text-muted-foreground">{t.company}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
