import { Metadata } from "next";
import { Navbar } from "@/components/layout/navbar";
import { Footer } from "@/components/layout/footer";

export const metadata: Metadata = { title: "FAQ", description: "Frequently asked questions about 3Dx Studio 3D printing services." };

const faqs = [
  { q: "What file formats do you accept?", a: "We accept .STL, .OBJ, .STEP/.STP, and .3MF files up to 100MB. STL is the most common format for 3D printing." },
  { q: "How is pricing calculated?", a: "Pricing is based on material volume (cm³) × material rate + post-processing add-ons. You'll receive a fixed quote before any payment is taken." },
  { q: "How long does it take?", a: "Standard lead time is 3–7 business days depending on material and complexity. Rush options available — contact us." },
  { q: "Can I order multiple quantities?", a: "Yes, up to 1000 units per order. Bulk discounts may apply — include quantity in your quote request." },
  { q: "What payment methods do you accept?", a: "We accept all major credit/debit cards via Stripe. Payment is only required after you accept your quote." },
  { q: "Do you offer post-processing?", a: "Yes — sanding, priming, painting, and assembly. Select your desired finish in the quote form or add a note." },
  { q: "How do I track my order?", a: "Once your order is placed, you'll get a tracking link in your customer dashboard and via email at each status update." },
  { q: "What if I'm unhappy with my order?", a: "We stand behind our quality. Contact us within 7 days of delivery and we'll reprint or refund your order." },
  { q: "Do you ship internationally?", a: "Currently we ship within the US. International shipping is coming soon — contact us for large international orders." },
  { q: "Can you sign an NDA?", a: "Absolutely. We treat all client files as confidential. Contact us and we'll arrange an NDA before you upload." },
];

export default function FAQPage() {
  return (
    <>
      <Navbar />
      <main className="py-16">
        <div className="container mx-auto px-4 max-w-3xl">
          <div className="text-center mb-12">
            <h1 className="text-4xl font-bold mb-4">Frequently Asked Questions</h1>
            <p className="text-muted-foreground">Everything you need to know about 3Dx Studio.</p>
          </div>
          <div className="space-y-4">
            {faqs.map(({ q, a }) => (
              <details key={q} className="group rounded-xl border border-border p-6 cursor-pointer">
                <summary className="font-semibold list-none flex items-center justify-between">
                  {q}
                  <span className="text-primary text-xl group-open:rotate-45 transition-transform">+</span>
                </summary>
                <p className="mt-4 text-sm text-muted-foreground">{a}</p>
              </details>
            ))}
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
