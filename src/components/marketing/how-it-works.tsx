const steps = [
  { step: "01", title: "Upload Your File", description: "Upload .STL, .OBJ, .STEP, or .3MF files. Any size, any complexity." },
  { step: "02", title: "Choose Options", description: "Select material, finish, quantity, and color. Get an instant estimate." },
  { step: "03", title: "Review & Pay", description: "Receive a detailed quote within 24h. Pay securely online via Stripe." },
  { step: "04", title: "Track & Receive", description: "Real-time production updates. Your parts delivered to your door." },
];

export function HowItWorksSection() {
  return (
    <section className="py-20">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold mb-3">How It Works</h2>
          <p className="text-muted-foreground max-w-xl mx-auto">From file to finished part in 4 simple steps.</p>
        </div>
        <div className="grid md:grid-cols-4 gap-8 relative">
          {/* Connector line */}
          <div className="hidden md:block absolute top-8 left-[12.5%] right-[12.5%] h-px bg-gradient-to-r from-transparent via-primary/40 to-transparent" />
          {steps.map(({ step, title, description }) => (
            <div key={step} className="relative text-center">
              <div className="mx-auto mb-4 w-16 h-16 rounded-full bg-primary/10 border-2 border-primary/30 flex items-center justify-center">
                <span className="text-primary font-bold text-sm">{step}</span>
              </div>
              <h3 className="font-semibold mb-2">{title}</h3>
              <p className="text-sm text-muted-foreground">{description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
