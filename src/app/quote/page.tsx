import { Metadata } from "next";
import { Navbar } from "@/components/layout/navbar";
import { Footer } from "@/components/layout/footer";
import { QuoteForm } from "@/components/quote/quote-form";

export const metadata: Metadata = {
  title: "Get a Quote",
  description: "Request a quote for your 3D printing project. Upload your file, choose materials and get pricing within 24 hours.",
};

export default function QuotePage() {
  return (
    <>
      <Navbar />
      <main className="min-h-screen py-16">
        <div className="container mx-auto px-4 max-w-3xl">
          <div className="text-center mb-10">
            <h1 className="text-3xl font-bold mb-3">Request a Quote</h1>
            <p className="text-muted-foreground">
              Fill in your project details and upload your 3D file. We'll review and send you a detailed quote within 24 hours.
            </p>
          </div>
          <QuoteForm />
        </div>
      </main>
      <Footer />
    </>
  );
}
