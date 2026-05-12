import Link from "next/link";
import { Printer } from "lucide-react";

const links = {
  Services: [
    { href: "/services", label: "All Services" },
    { href: "/materials", label: "Materials & Pricing" },
    { href: "/quote", label: "Get a Quote" },
    { href: "/upload", label: "Upload File" },
  ],
  Company: [
    { href: "/about", label: "About Us" },
    { href: "/blog", label: "Blog" },
    { href: "/contact", label: "Contact" },
    { href: "/faq", label: "FAQ" },
  ],
  Legal: [
    { href: "/privacy", label: "Privacy Policy" },
    { href: "/terms", label: "Terms of Service" },
  ],
};

export function Footer() {
  return (
    <footer className="border-t border-border bg-muted/30">
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-5 gap-8">
          <div className="md:col-span-2">
            <Link href="/" className="flex items-center gap-2 font-bold text-xl mb-4">
              <Printer className="h-6 w-6 text-primary" />
              <span>3Dx Studio</span>
            </Link>
            <p className="text-sm text-muted-foreground max-w-xs">
              Professional 3D printing services for makers, engineers, and businesses.
              Fast turnaround, premium quality.
            </p>
          </div>
          {Object.entries(links).map(([category, items]) => (
            <div key={category}>
              <h3 className="font-semibold text-sm mb-3">{category}</h3>
              <ul className="space-y-2">
                {items.map((item) => (
                  <li key={item.href}>
                    <Link href={item.href} className="text-sm text-muted-foreground hover:text-foreground transition-colors">
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        <div className="mt-10 pt-6 border-t border-border flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-xs text-muted-foreground">© {new Date().getFullYear()} 3Dx Studio. All rights reserved.</p>
          <p className="text-xs text-muted-foreground">Made with precision & passion.</p>
        </div>
      </div>
    </footer>
  );
}
