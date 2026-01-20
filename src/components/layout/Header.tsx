import { useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { Menu, X, Phone, Mail, ChevronDown, ChevronRight, ArrowRight, FileText, Package, Headphones } from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import {
  NavigationMenu,
  NavigationMenuContent,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
  NavigationMenuTrigger,
} from "@/components/ui/navigation-menu";
import {
  Collapsible,
  CollapsibleContent,
  CollapsibleTrigger,
} from "@/components/ui/collapsible";

const productCategories = [
  {
    title: "Piping Products",
    items: [
      "Pipes",
      "Fittings",
      "Flanges",
      "Bolts & Nuts",
      "Valves",
      "Actuators",
      "Strainers",
      "Special Coating & Cladding",
    ],
  },
  {
    title: "Electrical & Instrumentation",
    items: [
      "Instrumentation Valves & Fittings",
      "Cables",
      "Cable Trays",
      "Electrical Apparatus",
      "Electrical Fittings",
    ],
  },
  {
    title: "Package Items",
    items: ["Analyzer Packages", "System Design Packages"],
  },
  {
    title: "Equipment & Machinery",
    items: [
      "Fired Heaters",
      "Boilers & Incinerators",
      "Heat Exchangers",
      "Pressure Vessels",
      "Water Treatment Systems",
    ],
  },
  {
    title: "Fabrication & MRO",
    items: ["Steel Structure Fabrication", "MRO Products", "Scaffolding Systems"],
  },
];

const navigation = [
  { name: "Home", href: "/" },
  { name: "About Us", href: "/about" },
  { name: "Solutions", href: "/solutions" },
  { name: "Products", href: "/products", hasMegaMenu: true },
  { name: "Projects", href: "/projects" },
  { name: "Partners", href: "/partners" },
  { name: "Contact", href: "/contact" },
];

export function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [productsExpanded, setProductsExpanded] = useState(false);
  const location = useLocation();

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-background/95 backdrop-blur-md border-b border-border">
      {/* Top bar */}
      <div className="hidden lg:block bg-charcoal border-b border-border">
        <div className="container mx-auto px-4 py-2 flex justify-between items-center text-sm">
          <div className="flex items-center gap-6">
            <a href="tel:+96522843398" className="flex items-center gap-2 text-muted-foreground hover:text-accent transition-colors">
              <Phone className="h-3.5 w-3.5" />
              <span>+965 2284 3398</span>
            </a>
            <a href="mailto:info@uegtc.com" className="flex items-center gap-2 text-muted-foreground hover:text-accent transition-colors">
              <Mail className="h-3.5 w-3.5" />
              <span>info@uegtc.com</span>
            </a>
          </div>
          <div className="text-muted-foreground">
            Kuwait • UAE
          </div>
        </div>
      </div>

      {/* Main navigation */}
      <nav className="container mx-auto px-4 py-4 flex items-center justify-between">
        {/* Logo */}
        <Link to="/" className="flex items-center gap-3">
          <img src="/logo.png" alt="United Engineering" className="h-16 w-auto object-contain mix-blend-screen invert hue-rotate-180 brightness-110 contrast-125" />
        </Link>

        {/* Desktop navigation */}
        <div className="hidden lg:flex items-center gap-1">
          <NavigationMenu>
            <NavigationMenuList>
              {navigation.map((item) => (
                <NavigationMenuItem key={item.name}>
                  {item.hasMegaMenu ? (
                    <>
                      <NavigationMenuTrigger
                        className={cn(
                          "px-4 py-2 text-sm font-medium bg-transparent hover:bg-secondary data-[state=open]:bg-secondary",
                          location.pathname === item.href
                            ? "text-accent"
                            : "text-muted-foreground hover:text-foreground"
                        )}
                      >
                        {item.name}
                      </NavigationMenuTrigger>
                      <NavigationMenuContent>
                        <div className="w-[900px] p-6 bg-popover">
                          {/* Category Columns */}
                          <div className="grid grid-cols-5 gap-6">
                            {productCategories.map((category) => (
                              <div key={category.title} className="space-y-3">
                                <h3 className="font-semibold text-sm text-foreground border-b border-border pb-2">
                                  {category.title}
                                </h3>
                                <ul className="space-y-1.5">
                                  {category.items.map((subItem) => (
                                    <li key={subItem}>
                                      <Link
                                        to={`/products?category=${encodeURIComponent(category.title)}`}
                                        className="text-sm text-muted-foreground hover:text-accent transition-colors flex items-center gap-1.5 group"
                                      >
                                        <ChevronRight className="h-3 w-3 opacity-0 -ml-3 group-hover:opacity-100 group-hover:ml-0 transition-all" />
                                        {subItem}
                                      </Link>
                                    </li>
                                  ))}
                                </ul>
                              </div>
                            ))}
                          </div>

                          {/* Bottom Action Links */}
                          <div className="mt-6 pt-4 border-t border-border flex items-center justify-between">
                            <div className="flex items-center gap-6">
                              <Link
                                to="/products"
                                className="flex items-center gap-2 text-sm font-medium text-accent hover:text-orange-hover transition-colors"
                              >
                                <Package className="h-4 w-4" />
                                View All Products
                                <ArrowRight className="h-3.5 w-3.5" />
                              </Link>
                              <Link
                                to="/contact?subject=datasheet"
                                className="flex items-center gap-2 text-sm font-medium text-muted-foreground hover:text-foreground transition-colors"
                              >
                                <FileText className="h-4 w-4" />
                                Request Product Datasheet
                              </Link>
                              <Link
                                to="/contact"
                                className="flex items-center gap-2 text-sm font-medium text-muted-foreground hover:text-foreground transition-colors"
                              >
                                <Headphones className="h-4 w-4" />
                                Contact Sales
                              </Link>
                            </div>
                          </div>
                        </div>
                      </NavigationMenuContent>
                    </>
                  ) : (
                    <NavigationMenuLink asChild>
                      <Link
                        to={item.href}
                        className={cn(
                          "px-4 py-2 text-sm font-medium rounded-md transition-colors inline-block",
                          location.pathname === item.href
                            ? "text-accent bg-accent/10"
                            : "text-muted-foreground hover:text-foreground hover:bg-secondary"
                        )}
                      >
                        {item.name}
                      </Link>
                    </NavigationMenuLink>
                  )}
                </NavigationMenuItem>
              ))}
            </NavigationMenuList>
          </NavigationMenu>
        </div>

        {/* CTA Buttons */}
        <div className="hidden lg:flex items-center gap-3">
          <Button variant="outline" size="sm" asChild>
            <Link to="/contact">Request Quote</Link>
          </Button>
          <Button size="sm" className="bg-accent hover:bg-orange-hover text-accent-foreground" asChild>
            <Link to="/contact">Contact Sales</Link>
          </Button>
        </div>

        {/* Mobile menu button */}
        <button
          type="button"
          className="lg:hidden p-2 text-muted-foreground hover:text-foreground"
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
        >
          {mobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </button>
      </nav>

      {/* Mobile menu */}
      {mobileMenuOpen && (
        <div className="lg:hidden bg-background border-t border-border max-h-[calc(100vh-120px)] overflow-y-auto">
          <div className="container mx-auto px-4 py-4 space-y-2">
            {navigation.map((item) => (
              item.hasMegaMenu ? (
                <Collapsible
                  key={item.name}
                  open={productsExpanded}
                  onOpenChange={setProductsExpanded}
                >
                  <CollapsibleTrigger
                    className={cn(
                      "flex items-center justify-between w-full px-4 py-3 rounded-md text-sm font-medium transition-colors",
                      location.pathname === item.href
                        ? "text-accent bg-accent/10"
                        : "text-muted-foreground hover:text-foreground hover:bg-secondary"
                    )}
                  >
                    {item.name}
                    <ChevronDown
                      className={cn(
                        "h-4 w-4 transition-transform",
                        productsExpanded && "rotate-180"
                      )}
                    />
                  </CollapsibleTrigger>
                  <CollapsibleContent className="space-y-1 mt-1">
                    {productCategories.map((category) => (
                      <div key={category.title} className="pl-4">
                        <div className="px-4 py-2 text-xs font-semibold text-foreground uppercase tracking-wider">
                          {category.title}
                        </div>
                        {category.items.map((subItem) => (
                          <Link
                            key={subItem}
                            to={`/products?category=${encodeURIComponent(category.title)}`}
                            onClick={() => setMobileMenuOpen(false)}
                            className="block px-4 py-2 text-sm text-muted-foreground hover:text-accent transition-colors"
                          >
                            {subItem}
                          </Link>
                        ))}
                      </div>
                    ))}
                    {/* Mobile action links */}
                    <div className="pl-4 pt-2 border-t border-border mt-2 space-y-1">
                      <Link
                        to="/products"
                        onClick={() => setMobileMenuOpen(false)}
                        className="flex items-center gap-2 px-4 py-2 text-sm font-medium text-accent"
                      >
                        <Package className="h-4 w-4" />
                        View All Products
                      </Link>
                      <Link
                        to="/contact?subject=datasheet"
                        onClick={() => setMobileMenuOpen(false)}
                        className="flex items-center gap-2 px-4 py-2 text-sm text-muted-foreground"
                      >
                        <FileText className="h-4 w-4" />
                        Request Datasheet
                      </Link>
                    </div>
                  </CollapsibleContent>
                </Collapsible>
              ) : (
                <Link
                  key={item.name}
                  to={item.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className={cn(
                    "block px-4 py-3 rounded-md text-sm font-medium transition-colors",
                    location.pathname === item.href
                      ? "text-accent bg-accent/10"
                      : "text-muted-foreground hover:text-foreground hover:bg-secondary"
                  )}
                >
                  {item.name}
                </Link>
              )
            ))}
            <div className="pt-4 flex flex-col gap-2">
              <Button variant="outline" asChild>
                <Link to="/contact" onClick={() => setMobileMenuOpen(false)}>Request Quote</Link>
              </Button>
              <Button className="bg-accent hover:bg-orange-hover text-accent-foreground" asChild>
                <Link to="/contact" onClick={() => setMobileMenuOpen(false)}>Contact Sales</Link>
              </Button>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
