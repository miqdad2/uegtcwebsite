import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Layout } from "@/components/layout/Layout";
import { SectionTitle } from "@/components/ui/section-title";
import { SeoMetadata } from "@/components/seo/SeoMetadata";
import heroImage from "@/assets/hero-refinery.jpg";
import {
  Award,
  Globe,
  Shield,
  MapPin,
  Wrench,
  Package,
  Factory,
  FileCheck,
  Droplets,
  Flame,
  Zap,
  Building2,
  Construction
} from "lucide-react";

const trustSignals = [
  { icon: Award, label: "15+ Years Experience", description: "Industry expertise since 2009" },
  { icon: Globe, label: "40+ Global Partners", description: "Exclusive agent network" },
  { icon: Shield, label: "KNPC Approved", description: "Regional certifications" },
  { icon: MapPin, label: "Kuwait & UAE", description: "Regional presence" },
];

const solutions = [
  {
    icon: Wrench,
    title: "EPC & Project Support",
    description: "Complete engineering, procurement, and construction support for oil & gas, petrochemical, and industrial projects.",
    href: "/solutions",
  },
  {
    icon: Package,
    title: "Industrial Trading & Supply",
    description: "Authorized distribution of premium industrial products from 40+ global manufacturers.",
    href: "/products",
  },
  {
    icon: Factory,
    title: "Fabrication & Contracting",
    description: "In-house fabrication capabilities including structural steel, piping, and on-site installation services.",
    href: "/projects",
  },
  {
    icon: FileCheck,
    title: "Consulting & TPI Services",
    description: "Technical consultation, third-party inspection, and quality assurance services.",
    href: "/solutions",
  },
];

const industries = [
  { icon: Flame, name: "Oil & Gas" },
  { icon: Factory, name: "Petrochemical" },
  { icon: Zap, name: "Power Generation" },
  { icon: Droplets, name: "Water Treatment" },
  { icon: Building2, name: "Infrastructure" },
  { icon: Construction, name: "Construction" },
];

const partners = [
  "KOLON WATERTECH",
  "DK-LOK",
  "WEIHUA",
  "HANMAEK",
  "WUJIN",
  "KOSO",
  "Chicago Pneumatic",
  "KIE Systems",
];

export default function HomePage() {
  return (
    <Layout>
      <SeoMetadata
        title="Home"
        description="United Engineering General Trading & Contracting Co. W.L.L. - Trusted partner for industrial trading, EPC support & contracting services in Kuwait & UAE."
        canonical="/"
      />
      {/* Hero Section */}
      <section className="relative min-h-[90vh] flex items-center">
        {/* Background */}
        <div className="absolute inset-0">
          <img
            src={heroImage}
            alt="Industrial refinery at dusk"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-charcoal via-charcoal/80 to-transparent" />
          <div className="absolute inset-0 bg-gradient-to-t from-charcoal via-transparent to-transparent" />
        </div>

        {/* Content */}
        <div className="relative container mx-auto px-4 py-24">
          <div className="max-w-3xl animate-fade-in">
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-accent/10 border border-accent/30 rounded-full mb-6">
              <span className="h-2 w-2 bg-accent rounded-full animate-pulse" />
              <span className="text-accent text-sm font-medium">Trusted Partner Since 2009</span>
            </div>

            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-foreground leading-tight">
              Engineering Solutions for{" "}
              <span className="text-accent">Oil, Gas & Industrial</span> Projects
            </h1>

            <p className="mt-6 text-xl text-muted-foreground max-w-2xl">
              Trusted trading, EPC support & contracting partner in Kuwait & Middle East.
              Delivering excellence through global partnerships and local expertise.
            </p>

            <div className="mt-10 flex flex-col sm:flex-row gap-4">
              <Button size="lg" className="bg-accent hover:bg-orange-hover text-accent-foreground group" asChild>
                <Link to="/solutions">
                  Explore Solutions
                  <ArrowRight className="ml-2 h-5 w-5 group-hover:translate-x-1 transition-transform" />
                </Link>
              </Button>
              <Button size="lg" variant="outline" className="border-border hover:bg-secondary" asChild>
                <Link to="/contact">
                  Request Consultation
                </Link>
              </Button>
            </div>
          </div>
        </div>

        {/* Bottom gradient fade */}
        <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-background to-transparent" />
      </section>

      {/* Trust Signals */}
      <section className="py-16 bg-charcoal-light border-y border-border">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8">
            {trustSignals.map((item, index) => (
              <div
                key={index}
                className="flex flex-col items-center text-center p-6 rounded-xl bg-card/50 border border-border hover:border-accent/50 transition-all duration-300 group"
                style={{ animationDelay: `${index * 100}ms` }}
              >
                <div className="w-14 h-14 rounded-full bg-accent/10 flex items-center justify-center mb-4 group-hover:bg-accent/20 transition-colors">
                  <item.icon className="h-7 w-7 text-accent" />
                </div>
                <h3 className="text-foreground font-bold text-lg">{item.label}</h3>
                <p className="text-muted-foreground text-sm mt-1">{item.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Solutions Grid */}
      <section className="py-24 bg-background">
        <div className="container mx-auto px-4">
          <SectionTitle
            title="Our Solutions"
            subtitle="Comprehensive industrial solutions tailored for your project requirements"
            centered
          />

          <div className="mt-16 grid md:grid-cols-2 gap-6">
            {solutions.map((solution, index) => (
              <Link
                key={index}
                to={solution.href}
                className="group p-8 rounded-xl bg-card border border-border hover:border-accent/50 transition-all duration-300 hover:-translate-y-1"
              >
                <div className="flex items-start gap-5">
                  <div className="w-14 h-14 rounded-lg bg-accent/10 flex items-center justify-center flex-shrink-0 group-hover:bg-accent/20 transition-colors">
                    <solution.icon className="h-7 w-7 text-accent" />
                  </div>
                  <div className="flex-1">
                    <h3 className="text-xl font-bold text-foreground group-hover:text-accent transition-colors">
                      {solution.title}
                    </h3>
                    <p className="mt-2 text-muted-foreground">
                      {solution.description}
                    </p>
                    <div className="mt-4 flex items-center text-accent text-sm font-medium">
                      Learn More
                      <ArrowRight className="ml-2 h-4 w-4 group-hover:translate-x-1 transition-transform" />
                    </div>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Industries Served */}
      <section className="py-20 bg-charcoal-light border-y border-border">
        <div className="container mx-auto px-4">
          <SectionTitle
            title="Industries We Serve"
            subtitle="Delivering specialized solutions across diverse industrial sectors"
            centered
          />

          <div className="mt-12 flex flex-wrap justify-center gap-4 lg:gap-6">
            {industries.map((industry, index) => (
              <div
                key={index}
                className="flex items-center gap-3 px-6 py-4 rounded-lg bg-card border border-border hover:border-accent/50 transition-all duration-300"
              >
                <industry.icon className="h-6 w-6 text-accent" />
                <span className="text-foreground font-medium">{industry.name}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Partners */}
      <section className="py-20 bg-background">
        <div className="container mx-auto px-4">
          <SectionTitle
            title="Global Partners"
            subtitle="Exclusive agent for 40+ leading industrial manufacturers"
            centered
          />

          <div className="mt-12 grid grid-cols-2 md:grid-cols-4 gap-6">
            {partners.map((partner, index) => (
              <div
                key={index}
                className="flex items-center justify-center h-24 px-6 rounded-lg bg-card border border-border hover:border-accent/30 transition-colors"
              >
                <span className="text-muted-foreground font-bold text-sm">{partner}</span>
              </div>
            ))}
          </div>

          <div className="mt-10 text-center">
            <Button variant="outline" asChild>
              <Link to="/partners">
                View All Partners
                <ArrowRight className="ml-2 h-4 w-4" />
              </Link>
            </Button>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 bg-gradient-to-r from-primary/20 via-charcoal-light to-primary/20 border-y border-border">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl lg:text-4xl font-bold text-foreground">
            Let's Discuss Your Next Project
          </h2>
          <p className="mt-4 text-lg text-muted-foreground max-w-2xl mx-auto">
            Ready to partner with a trusted industrial solutions provider?
            Contact our team to discuss your requirements.
          </p>
          <div className="mt-10 flex flex-col sm:flex-row justify-center gap-4">
            <Button size="lg" className="bg-accent hover:bg-orange-hover text-accent-foreground" asChild>
              <Link to="/contact">
                Contact Sales
                <ArrowRight className="ml-2 h-5 w-5" />
              </Link>
            </Button>
            <Button size="lg" variant="outline" asChild>
              <Link to="/about">Learn About Us</Link>
            </Button>
          </div>
        </div>
      </section>
    </Layout>
  );
}
