import { useParams, Navigate, Link } from "react-router-dom";
import { ArrowLeft, ArrowRight, CheckCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Layout } from "@/components/layout/Layout";
import { PageHeader } from "@/components/layout/PageHeader";
import { SeoMetadata } from "@/components/seo/SeoMetadata";
import { solutions } from "@/data/solutions";

export default function SolutionDetailPage() {
    const { slug } = useParams<{ slug: string }>();

    const solution = solutions.find(s => s.slug === slug);

    if (!solution) {
        return <Navigate to="/solutions" replace />;
    }

    return (
        <Layout>
            <SeoMetadata
                title={solution.title}
                description={solution.description}
                canonical={`/solutions/${slug}`}
                keywords={`${solution.title}, Industrial Services Kuwait, UEGTC Projects`}
            />

            <PageHeader
                title={solution.title}
                description={solution.description}
                breadcrumbs={[
                    { label: "Solutions", href: "/solutions" },
                    { label: solution.title }
                ]}
            />

            <section className="py-16 bg-background">
                <div className="container mx-auto px-4">
                    <Button variant="ghost" className="mb-8 pl-0 hover:pl-2 transition-all" asChild>
                        <Link to="/solutions">
                            <ArrowLeft className="mr-2 h-4 w-4" />
                            Back to Solutions
                        </Link>
                    </Button>

                    <div className="grid lg:grid-cols-3 gap-12">
                        <div className="lg:col-span-2">
                            <h2 className="text-2xl font-bold text-foreground mb-6">Service Overview</h2>
                            <div className="prose prose-lg text-muted-foreground mb-8">
                                <p className="lead text-xl text-foreground/80 mb-6">
                                    {solution.benefits}
                                </p>
                                <p>
                                    Our {solution.title} services are designed to meet the rigorous demands of the industrial sector.
                                    Leveraging decades of experience and a vast network of global partners, we deliver solutions that ensure
                                    efficiency, safety, and compliance.
                                </p>
                            </div>

                            <h3 className="text-xl font-bold text-foreground mb-6">Key Features & Capabilities</h3>
                            <div className="grid sm:grid-cols-2 gap-4">
                                {solution.features.map((feature, idx) => (
                                    <div key={idx} className="flex items-start gap-3 p-4 rounded-lg bg-card border border-border">
                                        <CheckCircle className="h-5 w-5 text-accent flex-shrink-0 mt-0.5" />
                                        <span className="text-sm font-medium">{feature}</span>
                                    </div>
                                ))}
                            </div>
                        </div>

                        <div className="lg:col-span-1">
                            <div className="sticky top-32 p-6 rounded-xl bg-charcoal-light border border-border">
                                <h3 className="text-lg font-bold text-foreground mb-4">Start Your Project</h3>
                                <p className="text-muted-foreground text-sm mb-6">
                                    Discuss your requirements with our technical team. We provide tailored proposals and expert consultation.
                                </p>
                                <Button className="w-full bg-accent hover:bg-orange-hover text-accent-foreground mb-3" asChild>
                                    <Link to="/contact">
                                        Contact Us
                                        <ArrowRight className="ml-2 h-4 w-4" />
                                    </Link>
                                </Button>
                                <div className="text-center">
                                    <span className="text-xs text-muted-foreground">Response within 24 hours</span>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>
        </Layout>
    );
}
