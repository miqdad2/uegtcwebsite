import { Link } from "react-router-dom";
import { ArrowRight, Shield, CheckCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Layout } from "@/components/layout/Layout";
import { PageHeader } from "@/components/layout/PageHeader";
import { SectionTitle } from "@/components/ui/section-title";

import fabricationShop from "@/assets/fabrication-shop.jpg";
import pipingWorks from "@/assets/piping-works.jpg";
import structuralFab from "@/assets/structural-fabrication.jpg";
import onsiteServices from "@/assets/onsite-services.jpg";

const projects = [
  {
    title: "Fabrication Shop",
    description: "Our in-house fabrication facility is equipped with modern machinery and skilled workforce to deliver quality fabrication work.",
    image: fabricationShop,
    details: [
      "Location: Mina Abdullah, Kuwait",
      "Area: 5,000+ sqm covered facility",
      "Capacity: Large-scale structural and piping fabrication",
    ],
  },
  {
    title: "Piping Works",
    description: "Complete piping solutions including fabrication, installation, and testing for industrial applications.",
    image: pipingWorks,
    details: [
      "Carbon steel, stainless steel, and alloy piping",
      "Orbital welding capabilities",
      "Hydrostatic testing and documentation",
    ],
  },
  {
    title: "Structural Fabrication",
    description: "Heavy structural steel fabrication for industrial facilities, pipe racks, and equipment supports.",
    image: structuralFab,
    details: [
      "Pipe racks and equipment supports",
      "Industrial building structures",
      "Platforms and access systems",
    ],
  },
  {
    title: "On-Site Services",
    description: "Professional on-site installation, maintenance, and support services for industrial projects.",
    image: onsiteServices,
    details: [
      "Installation and erection",
      "Shutdown and turnaround support",
      "Maintenance and repair services",
    ],
  },
];

const certifications = [
  "KNPC Approved Contractor",
  "KNPC Material Vendor Registration",
  "ISO Quality Management Standards",
  "Health & Safety Certifications",
];

const capabilities = [
  "Structural steel fabrication up to heavy tonnage",
  "Piping spool fabrication with orbital welding",
  "Pressure vessel and tank fabrication",
  "Surface preparation and coating",
  "NDT and quality inspection",
  "Complete project documentation",
];

export default function ProjectsPage() {
  return (
    <Layout>
      <PageHeader
        title="Projects & Capabilities"
        description="Explore our fabrication capabilities, project portfolio, and industry certifications."
        breadcrumbs={[{ label: "Projects" }]}
      />

      {/* Projects Gallery */}
      <section className="py-20 bg-background">
        <div className="container mx-auto px-4">
          <SectionTitle
            title="Our Work"
            subtitle="Delivering quality fabrication and installation services across industrial sectors"
            centered
          />

          <div className="mt-16 grid md:grid-cols-2 gap-8">
            {projects.map((project, index) => (
              <div
                key={index}
                className="group rounded-xl overflow-hidden bg-card border border-border hover:border-accent/50 transition-all duration-300"
              >
                <div className="relative h-64 overflow-hidden">
                  <img
                    src={project.image}
                    alt={project.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-charcoal/80 to-transparent" />
                  <h3 className="absolute bottom-4 left-6 text-2xl font-bold text-foreground">
                    {project.title}
                  </h3>
                </div>
                <div className="p-6">
                  <p className="text-muted-foreground mb-4">{project.description}</p>
                  <ul className="space-y-2">
                    {project.details.map((detail, detailIndex) => (
                      <li key={detailIndex} className="flex items-center gap-2 text-sm text-muted-foreground">
                        <CheckCircle className="h-4 w-4 text-accent flex-shrink-0" />
                        {detail}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Capabilities */}
      <section className="py-20 bg-charcoal-light border-y border-border">
        <div className="container mx-auto px-4">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <SectionTitle title="Our Capabilities" />
              <p className="mt-6 text-muted-foreground">
                Our fabrication shop is equipped with state-of-the-art machinery and 
                staffed by experienced professionals to handle projects of varying 
                complexity and scale.
              </p>
              <div className="mt-8 grid gap-3">
                {capabilities.map((capability, index) => (
                  <div
                    key={index}
                    className="flex items-center gap-3 p-4 rounded-lg bg-card border border-border"
                  >
                    <CheckCircle className="h-5 w-5 text-accent flex-shrink-0" />
                    <span className="text-foreground">{capability}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="p-8 rounded-xl bg-card border border-border">
              <div className="flex items-center gap-4 mb-6">
                <div className="w-14 h-14 rounded-lg bg-accent/10 flex items-center justify-center">
                  <Shield className="h-7 w-7 text-accent" />
                </div>
                <h3 className="text-2xl font-bold text-foreground">
                  Certifications & Approvals
                </h3>
              </div>
              <p className="text-muted-foreground mb-6">
                We maintain all necessary certifications and approvals to serve 
                major EPC clients and national oil companies in the region.
              </p>
              <div className="space-y-3">
                {certifications.map((cert, index) => (
                  <div
                    key={index}
                    className="flex items-center gap-3 p-4 rounded-lg bg-secondary/50"
                  >
                    <Shield className="h-5 w-5 text-accent" />
                    <span className="text-foreground font-medium">{cert}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 bg-background">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl font-bold text-foreground">
            Let's Work Together
          </h2>
          <p className="mt-4 text-muted-foreground max-w-2xl mx-auto">
            Interested in our fabrication and contracting capabilities? 
            Contact us to discuss your project requirements.
          </p>
          <div className="mt-10 flex flex-col sm:flex-row justify-center gap-4">
            <Button size="lg" className="bg-accent hover:bg-orange-hover text-accent-foreground" asChild>
              <Link to="/contact">
                Request Consultation
                <ArrowRight className="ml-2 h-5 w-5" />
              </Link>
            </Button>
            <Button size="lg" variant="outline" asChild>
              <Link to="/solutions">View Our Solutions</Link>
            </Button>
          </div>
        </div>
      </section>
    </Layout>
  );
}
