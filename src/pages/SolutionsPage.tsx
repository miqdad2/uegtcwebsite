import { Link } from "react-router-dom";
import { ArrowRight, CheckCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Layout } from "@/components/layout/Layout";
import { PageHeader } from "@/components/layout/PageHeader";
import { SectionTitle } from "@/components/ui/section-title";
import { solutions } from "@/data/solutions";
import { SeoMetadata } from "@/components/seo/SeoMetadata";

export default function SolutionsPage() {
  return (
    <Layout>
      <SeoMetadata
        title="Industrial Engineering Solutions & EPC Services"
        description="Comprehensive industrial solutions tailored for oil & gas, petrochemical, and infrastructure projects. EPC support, consulting, fabrication, and welding services."
        canonical="/solutions"
      />
      <PageHeader
        title="Our Solutions"
        description="Comprehensive industrial solutions tailored for oil & gas, petrochemical, and infrastructure projects."
        breadcrumbs={[{ label: "Solutions" }]}
      />

      {/* Solutions Overview */}
      <section className="py-20 bg-background">
        <div className="container mx-auto px-4">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <p className="text-lg text-muted-foreground">
              United Engineering delivers end-to-end industrial solutions that combine global
              partnerships with local expertise. From project inception to completion, we provide
              the technical support and resources your projects require.
            </p>
          </div>

          <div className="space-y-16">
            {solutions.map((solution, index) => (
              <div
                key={solution.id}
                id={solution.id}
                className={`grid lg:grid-cols-2 gap-12 items-center ${index % 2 === 1 ? "lg:flex-row-reverse" : ""
                  }`}
              >
                <div className={index % 2 === 1 ? "lg:order-2" : ""}>
                  <div className="flex items-center gap-4 mb-6">
                    <div className="w-14 h-14 rounded-lg bg-accent/10 flex items-center justify-center">
                      <solution.icon className="h-7 w-7 text-accent" />
                    </div>
                    <h2 className="text-2xl lg:text-3xl font-bold text-foreground">
                      {solution.title}
                    </h2>
                  </div>
                  <p className="text-muted-foreground mb-6">{solution.description}</p>
                  <div className="p-4 rounded-lg bg-accent/5 border border-accent/20 mb-6">
                    <p className="text-accent font-medium">{solution.benefits}</p>
                  </div>
                  <div className="flex gap-4">
                    <Button className="bg-accent hover:bg-orange-hover text-accent-foreground" asChild>
                      <Link to="/contact">
                        Request Consultation
                        <ArrowRight className="ml-2 h-4 w-4" />
                      </Link>
                    </Button>
                    <Button variant="outline" asChild>
                      <Link to={`/solutions/${solution.slug}`}>
                        Learn More
                      </Link>
                    </Button>
                  </div>
                </div>

                <div className={`p-8 rounded-xl bg-card border border-border ${index % 2 === 1 ? "lg:order-1" : ""}`}>
                  <h3 className="text-foreground font-semibold mb-6">Key Services</h3>
                  <div className="grid gap-3">
                    {solution.features.map((feature, featureIndex) => (
                      <div key={featureIndex} className="flex items-center gap-3">
                        <CheckCircle className="h-5 w-5 text-accent flex-shrink-0" />
                        <span className="text-muted-foreground">{feature}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 bg-charcoal-light border-t border-border">
        <div className="container mx-auto px-4 text-center">
          <SectionTitle
            title="Ready to Get Started?"
            subtitle="Contact our team to discuss your project requirements and discover how we can support your success."
            centered
          />
          <div className="mt-10 flex flex-col sm:flex-row justify-center gap-4">
            <Button size="lg" className="bg-accent hover:bg-orange-hover text-accent-foreground" asChild>
              <Link to="/contact">
                Contact Sales
                <ArrowRight className="ml-2 h-5 w-5" />
              </Link>
            </Button>
            <Button size="lg" variant="outline" asChild>
              <Link to="/products">View Products</Link>
            </Button>
          </div>
        </div>
      </section>
    </Layout>
  );
}
