import { useState } from "react";
import { Link } from "react-router-dom";
import { ArrowRight, FileText, Phone } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Layout } from "@/components/layout/Layout";
import { PageHeader } from "@/components/layout/PageHeader";
import { cn } from "@/lib/utils";
import { products, categories } from "@/data/products";
import { SeoMetadata } from "@/components/seo/SeoMetadata";

export default function ProductsPage() {
  const [selectedCategory, setSelectedCategory] = useState("all");

  const filteredProducts = selectedCategory === "all"
    ? products
    : products.filter(p => p.category === selectedCategory);

  return (
    <Layout>
      <SeoMetadata
        title="Industrial Products & Supply"
        description="Authorized distributor for premium industrial products: piping, electrical, safety equipment, and machinery from 40+ global manufacturers."
        canonical="/products"
      />
      <PageHeader
        title="Products"
        description="Authorized distributor for premium industrial products from 40+ global manufacturers."
        breadcrumbs={[{ label: "Products" }]}
      />

      <section className="py-12 bg-background">
        <div className="container mx-auto px-4">
          <div className="flex flex-col lg:flex-row gap-8">
            {/* Sidebar Filters */}
            <aside className="lg:w-64 flex-shrink-0">
              <div className="sticky top-32 p-6 rounded-xl bg-card border border-border">
                <h3 className="text-foreground font-semibold mb-4">Categories</h3>
                <nav className="space-y-1">
                  {categories.map((category) => (
                    <button
                      key={category.id}
                      onClick={() => setSelectedCategory(category.id)}
                      className={cn(
                        "w-full text-left px-4 py-2.5 rounded-lg text-sm font-medium transition-colors",
                        selectedCategory === category.id
                          ? "bg-accent text-accent-foreground"
                          : "text-muted-foreground hover:text-foreground hover:bg-secondary"
                      )}
                    >
                      {category.name}
                    </button>
                  ))}
                </nav>
              </div>
            </aside>

            {/* Product Grid */}
            <div className="flex-1">
              <div className="mb-6 flex items-center justify-between">
                <p className="text-muted-foreground">
                  Showing {filteredProducts.length} products
                </p>
              </div>

              <div className="grid sm:grid-cols-2 xl:grid-cols-3 gap-6">
                {filteredProducts.map((product) => (
                  <div
                    key={product.id}
                    className="group p-6 rounded-xl bg-card border border-border hover:border-accent/50 transition-all duration-300 flex flex-col h-full"
                  >
                    {/* Product Image Placeholder */}
                    <Link to={`/products/${product.slug}`} className="block w-full h-40 rounded-lg bg-secondary/50 flex items-center justify-center mb-4 transition-transform hover:scale-105">
                      <div className="text-4xl text-muted-foreground/50">📦</div>
                    </Link>

                    <div className="mb-2">
                      <span className="text-xs font-medium text-accent uppercase tracking-wide">
                        {categories.find(c => c.id === product.category)?.name}
                      </span>
                    </div>

                    <Link to={`/products/${product.slug}`} className="block">
                      <h3 className="text-lg font-semibold text-foreground group-hover:text-accent transition-colors">
                        {product.name}
                      </h3>
                    </Link>

                    <p className="mt-2 text-muted-foreground text-sm flex-grow">
                      {product.description}
                    </p>

                    <div className="mt-4 flex gap-2">
                      <Button size="sm" variant="outline" className="flex-1" asChild>
                        <Link to={`/products/${product.slug}`}>
                          <FileText className="h-4 w-4 mr-1" />
                          Details
                        </Link>
                      </Button>
                      <Button size="sm" className="flex-1 bg-accent hover:bg-orange-hover text-accent-foreground" asChild>
                        <Link to="/contact">
                          <Phone className="h-4 w-4 mr-1" />
                          Quote
                        </Link>
                      </Button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 bg-charcoal-light border-t border-border">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-2xl lg:text-3xl font-bold text-foreground">
            Need a Custom Product Quote?
          </h2>
          <p className="mt-3 text-muted-foreground max-w-xl mx-auto">
            Contact our sales team for pricing, availability, and technical specifications.
          </p>
          <Button size="lg" className="mt-8 bg-accent hover:bg-orange-hover text-accent-foreground" asChild>
            <Link to="/contact">
              Request Quote
              <ArrowRight className="ml-2 h-5 w-5" />
            </Link>
          </Button>
        </div>
      </section>
    </Layout>
  );
}
