import { useState } from "react";
import { X } from "lucide-react";
import { Layout } from "@/components/layout/Layout";
import { PageHeader } from "@/components/layout/PageHeader";
import { SectionTitle } from "@/components/ui/section-title";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";

interface Partner {
  name: string;
  category: string;
  description: string;
  products: string[];
}

const partners: Partner[] = [
  { name: "KOLON WATERTECH", category: "Water Treatment", description: "Leading water treatment technology provider", products: ["Membrane systems", "Water treatment plants", "Desalination equipment"] },
  { name: "DK-LOK", category: "Valves & Fittings", description: "Precision valve and fitting manufacturer", products: ["Tube fittings", "Ball valves", "Needle valves", "Check valves"] },
  { name: "FRHE (昌张重装)", category: "Equipment", description: "Heavy equipment manufacturer from China", products: ["Pressure vessels", "Heat exchangers", "Storage tanks"] },
  { name: "WEIHUA", category: "Equipment", description: "Leading crane and hoist manufacturer", products: ["Overhead cranes", "Gantry cranes", "Hoisting equipment"] },
  { name: "Young Hwa Construction", category: "Engineering", description: "Construction and engineering company", products: ["Construction services", "Engineering support"] },
  { name: "HANMAEK Heavy Industry", category: "Equipment", description: "Heavy industrial equipment specialist", products: ["Industrial equipment", "Heavy machinery"] },
  { name: "KS Korea", category: "Instruments", description: "Precision instruments manufacturer", products: ["Flow meters", "Level indicators", "Process instruments"] },
  { name: "Yangzhou Lontrin Steel Tube", category: "Piping", description: "Steel pipe manufacturer", products: ["Carbon steel pipes", "Alloy pipes", "Stainless steel tubes"] },
  { name: "WUJIN", category: "Piping", description: "Pipe and fitting solutions provider", products: ["Pipe fittings", "Flanges", "Special alloy products"] },
  { name: "Seng Heng Engineering", category: "Engineering", description: "Engineering solutions provider", products: ["Engineering services", "Project support"] },
  { name: "BAOSHENG CABLE", category: "Electrical", description: "Power cable manufacturer", products: ["Power cables", "Control cables", "Instrumentation cables"] },
  { name: "KOSO", category: "Valves", description: "Control valve specialist", products: ["Control valves", "Actuators", "Positioners"] },
  { name: "Chicago Pneumatic", category: "Equipment", description: "Compressed air equipment provider", products: ["Compressors", "Pneumatic tools", "Air treatment"] },
  { name: "TOP", category: "Equipment", description: "Industrial equipment manufacturer", products: ["Industrial machinery", "Processing equipment"] },
  { name: "KIE Systems", category: "Instruments", description: "Instrumentation and control systems", products: ["Control systems", "Instrumentation", "Automation"] },
  { name: "WOOSUNG FLOWTEC", category: "Valves", description: "Flow control solutions", products: ["Ball valves", "Butterfly valves", "Gate valves"] },
  { name: "LONGTAIDI Pipe Technology", category: "Piping", description: "Advanced piping solutions", products: ["Specialty pipes", "Pipe fittings"] },
  { name: "China Petroleum Jilin Chemical", category: "Chemicals", description: "Petrochemical products supplier", products: ["Petrochemicals", "Industrial chemicals"] },
  { name: "WAROM Technology", category: "Electrical", description: "Explosion-proof electrical equipment", products: ["Ex-proof lighting", "Ex-proof junction boxes", "Ex-proof cables"] },
  { name: "HYUPJIN GLOBAL", category: "Logistics", description: "Project logistics and supply chain", products: ["Logistics services", "Supply chain management"] },
  { name: "Sinopec Shashi Steel Pipe", category: "Piping", description: "Large diameter steel pipe manufacturer", products: ["Large diameter pipes", "Line pipes", "Offshore pipes"] },
];

const categories = ["All", "Valves & Fittings", "Valves", "Piping", "Electrical", "Equipment", "Instruments", "Engineering", "Water Treatment", "Chemicals", "Logistics"];

export default function PartnersPage() {
  const [selectedPartner, setSelectedPartner] = useState<Partner | null>(null);
  const [selectedCategory, setSelectedCategory] = useState("All");

  const filteredPartners = selectedCategory === "All"
    ? partners
    : partners.filter(p => p.category === selectedCategory);

  return (
    <Layout>
      <PageHeader
        title="Our Partners"
        description="Exclusive agent for 40+ leading industrial manufacturers worldwide."
        breadcrumbs={[{ label: "Partners" }]}
      />

      <section className="py-16 bg-background">
        <div className="container mx-auto px-4">
          <div className="text-center max-w-3xl mx-auto mb-12">
            <p className="text-lg text-muted-foreground">
              United Engineering currently represents roughly 40 different companies as 
              <span className="text-accent font-semibold"> Exclusive Kuwait Agent</span>. 
              We provide comprehensive support for all products we represent.
            </p>
          </div>

          {/* Category Filter */}
          <div className="flex flex-wrap justify-center gap-2 mb-12">
            {categories.map((category) => (
              <Button
                key={category}
                variant={selectedCategory === category ? "default" : "outline"}
                size="sm"
                onClick={() => setSelectedCategory(category)}
                className={selectedCategory === category ? "bg-accent hover:bg-orange-hover text-accent-foreground" : ""}
              >
                {category}
              </Button>
            ))}
          </div>

          {/* Partners Grid */}
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-4">
            {filteredPartners.map((partner, index) => (
              <button
                key={index}
                onClick={() => setSelectedPartner(partner)}
                className="group p-6 rounded-xl bg-card border border-border hover:border-accent/50 transition-all duration-300 text-center"
              >
                <div className="h-16 flex items-center justify-center mb-3">
                  <span className="text-foreground font-bold text-sm group-hover:text-accent transition-colors">
                    {partner.name}
                  </span>
                </div>
                <span className="text-xs text-muted-foreground">{partner.category}</span>
              </button>
            ))}
          </div>

          <p className="mt-12 text-center text-sm text-muted-foreground">
            <strong>Disclaimer:</strong> All logos and trademarks are proprietary of their respective owners.
          </p>
        </div>
      </section>

      {/* Partner Modal */}
      <Dialog open={!!selectedPartner} onOpenChange={() => setSelectedPartner(null)}>
        <DialogContent className="bg-card border-border max-w-md">
          <DialogHeader>
            <DialogTitle className="text-foreground text-xl">{selectedPartner?.name}</DialogTitle>
          </DialogHeader>
          <div className="mt-4">
            <div className="mb-4">
              <span className="inline-block px-3 py-1 rounded-full bg-accent/10 text-accent text-sm font-medium">
                {selectedPartner?.category}
              </span>
            </div>
            <p className="text-muted-foreground mb-6">{selectedPartner?.description}</p>
            <div>
              <h4 className="text-foreground font-semibold mb-3">Products Represented:</h4>
              <ul className="space-y-2">
                {selectedPartner?.products.map((product, index) => (
                  <li key={index} className="flex items-center gap-2 text-muted-foreground text-sm">
                    <span className="h-1.5 w-1.5 rounded-full bg-accent" />
                    {product}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </DialogContent>
      </Dialog>

      {/* CTA */}
      <section className="py-16 bg-charcoal-light border-t border-border">
        <div className="container mx-auto px-4 text-center">
          <SectionTitle
            title="Interested in Our Products?"
            subtitle="Contact our sales team for product information, pricing, and availability."
            centered
          />
          <Button size="lg" className="mt-8 bg-accent hover:bg-orange-hover text-accent-foreground" asChild>
            <a href="/contact">Contact Sales</a>
          </Button>
        </div>
      </section>
    </Layout>
  );
}
