import { useParams, Navigate, Link } from "react-router-dom";
import { ArrowLeft, Phone, FileText } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Layout } from "@/components/layout/Layout";
import { PageHeader } from "@/components/layout/PageHeader";
import { SeoMetadata } from "@/components/seo/SeoMetadata";
import { products, categories } from "@/data/products";

export default function ProductDetailPage() {
    const { slug } = useParams<{ slug: string }>();

    // Find product by slug
    const product = products.find(p => p.slug === slug);

    // Handle not found
    if (!product) {
        return <Navigate to="/products" replace />;
    }

    const categoryName = categories.find(c => c.id === product.category)?.name || "Product";

    return (
        <Layout>
            <SeoMetadata
                title={product.name}
                description={product.description}
                canonical={`/products/${slug}`}
                ogType="product"
                keywords={`${product.name}, ${categoryName}, Industrial Supplies Kuwait, UEGTC`}
            />

            <PageHeader
                title={product.name}
                description={categoryName}
                breadcrumbs={[
                    { label: "Products", href: "/products" },
                    { label: product.name }
                ]}
            />

            <section className="py-16 bg-background">
                <div className="container mx-auto px-4">
                    <Button variant="ghost" className="mb-8 pl-0 hover:pl-2 transition-all" asChild>
                        <Link to="/products">
                            <ArrowLeft className="mr-2 h-4 w-4" />
                            Back to Products
                        </Link>
                    </Button>

                    <div className="grid lg:grid-cols-2 gap-12">
                        {/* Image Placeholder */}
                        <div className="aspect-video lg:aspect-square rounded-2xl bg-secondary/30 flex items-center justify-center border border-border">
                            <span className="text-6xl">📦</span>
                        </div>

                        {/* Content */}
                        <div>
                            <div className="inline-block px-3 py-1 rounded-full bg-accent/10 border border-accent/20 text-accent text-sm font-medium mb-6">
                                {categoryName}
                            </div>

                            <h1 className="text-3xl lg:text-4xl font-bold text-foreground mb-6">
                                {product.name}
                            </h1>

                            <div className="prose prose-lg text-muted-foreground mb-8">
                                <p>{product.description}</p>
                                <p>
                                    As an authorized distributor, UEGTC provides genuine {product.name} with full manufacturer warranty and technical support.
                                    We serve clients across Kuwait and the UAE, ensuring timely delivery and competitive pricing.
                                </p>
                            </div>

                            <div className="flex flex-col sm:flex-row gap-4">
                                <Button size="lg" className="bg-accent hover:bg-orange-hover text-accent-foreground" asChild>
                                    <Link to="/contact">
                                        <Phone className="mr-2 h-5 w-5" />
                                        Request Quote
                                    </Link>
                                </Button>
                                <Button size="lg" variant="outline">
                                    <FileText className="mr-2 h-5 w-5" />
                                    Download Datasheet
                                </Button>
                            </div>

                            {/* Specifications Placeholder */}
                            <div className="mt-12 p-6 rounded-xl bg-card border border-border">
                                <h3 className="text-lg font-semibold text-foreground mb-4">Technical Specifications</h3>
                                <div className="grid grid-cols-2 gap-4 text-sm">
                                    <div className="py-2 border-b border-border">Standards</div>
                                    <div className="py-2 border-b border-border text-muted-foreground">API, ASTM, ASME</div>

                                    <div className="py-2 border-b border-border">Origin</div>
                                    <div className="py-2 border-b border-border text-muted-foreground">Global Manufacturers</div>

                                    <div className="py-2 border-b border-border">Availability</div>
                                    <div className="py-2 border-b border-border text-muted-foreground">In Stock / Order</div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Related Products maybe? */}
        </Layout>
    );
}
