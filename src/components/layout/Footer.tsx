import { Link } from "react-router-dom";
import { MapPin, Phone, Mail, ArrowUp } from "lucide-react";

const footerLinks = {
  solutions: [
    { name: "EPC & Project Support", href: "/solutions" },
    { name: "Consulting & TPI", href: "/solutions" },
    { name: "Auto Welding Services", href: "/solutions" },
    { name: "Fabrication & Installation", href: "/solutions" },
  ],
  products: [
    { name: "Piping Products", href: "/products" },
    { name: "Electrical Products", href: "/products" },
    { name: "Equipment & Machinery", href: "/products" },
    { name: "MRO & Scaffolding", href: "/products" },
  ],
  company: [
    { name: "About Us", href: "/about" },
    { name: "Our Partners", href: "/partners" },
    { name: "Projects", href: "/projects" },
    { name: "Contact", href: "/contact" },
  ],
};

export function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="bg-charcoal border-t border-border">
      {/* Main footer */}
      <div className="container mx-auto px-4 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-12">
          {/* Company info */}
          <div className="lg:col-span-2">
            <div className="mb-6">
              <img src="/logo.png" alt="United Engineering" className="h-16 w-auto object-contain mix-blend-screen invert hue-rotate-180 brightness-110 contrast-125" />
            </div>
            <p className="text-muted-foreground mb-6 max-w-sm">
              Your trusted partner for industrial trading, EPC support, and contracting services
              across Kuwait and the Middle East region.
            </p>
            <div className="space-y-3">
              <div className="flex items-start gap-3">
                <MapPin className="h-5 w-5 text-accent flex-shrink-0 mt-0.5" />
                <div className="text-muted-foreground text-sm">
                  Office #3, Floor 4, Awtad Mall, Block 5,<br />
                  Egaila, Ahmadi Governorate, Kuwait
                </div>
              </div>
              <a href="tel:+96522843398" className="flex items-center gap-3 text-muted-foreground text-sm hover:text-accent transition-colors">
                <Phone className="h-5 w-5 text-accent" />
                <span>+965 2284 3398</span>
              </a>
              <a href="mailto:info@uegtc.com" className="flex items-center gap-3 text-muted-foreground text-sm hover:text-accent transition-colors">
                <Mail className="h-5 w-5 text-accent" />
                <span>info@uegtc.com</span>
              </a>
            </div>
          </div>

          {/* Solutions */}
          <div>
            <h4 className="text-foreground font-semibold mb-4">Solutions</h4>
            <ul className="space-y-3">
              {footerLinks.solutions.map((link) => (
                <li key={link.name}>
                  <Link
                    to={link.href}
                    className="text-muted-foreground text-sm hover:text-accent transition-colors"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Products */}
          <div>
            <h4 className="text-foreground font-semibold mb-4">Products</h4>
            <ul className="space-y-3">
              {footerLinks.products.map((link) => (
                <li key={link.name}>
                  <Link
                    to={link.href}
                    className="text-muted-foreground text-sm hover:text-accent transition-colors"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Company */}
          <div>
            <h4 className="text-foreground font-semibold mb-4">Company</h4>
            <ul className="space-y-3">
              {footerLinks.company.map((link) => (
                <li key={link.name}>
                  <Link
                    to={link.href}
                    className="text-muted-foreground text-sm hover:text-accent transition-colors"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="border-t border-border">
        <div className="container mx-auto px-4 py-6 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-muted-foreground text-sm text-center md:text-left">
            © {new Date().getFullYear()} United Engineering General Trading & Contracting Co. W.L.L. All Rights Reserved.
          </p>
          <button
            onClick={scrollToTop}
            className="p-3 bg-accent hover:bg-orange-hover rounded-full text-accent-foreground transition-colors"
            aria-label="Scroll to top"
          >
            <ArrowUp className="h-5 w-5" />
          </button>
        </div>
      </div>
    </footer>
  );
}
