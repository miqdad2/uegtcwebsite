import { Layout } from "@/components/layout/Layout";
import { PageHeader } from "@/components/layout/PageHeader";
import { SectionTitle } from "@/components/ui/section-title";
import { 
  Target, 
  Eye, 
  Award,
  Users,
  Globe,
  Shield,
  CheckCircle,
  Building2
} from "lucide-react";

const timeline = [
  { year: "2009", title: "Company Founded", description: "Established in Kuwait as an industrial trading company" },
  { year: "2012", title: "KNPC Approval", description: "Obtained KNPC contractor approval for project services" },
  { year: "2015", title: "Fabrication Expansion", description: "Opened in-house fabrication facility in Kuwait" },
  { year: "2018", title: "UAE Operations", description: "Expanded operations with U.E International Middle East FZE" },
  { year: "2022", title: "40+ Partners", description: "Reached exclusive partnerships with 40+ global manufacturers" },
  { year: "2024", title: "Regional Growth", description: "Continued expansion across GCC markets" },
];

const values = [
  { icon: Target, title: "Competitive Price", description: "Best value solutions without compromising quality" },
  { icon: Shield, title: "Reliability", description: "Trusted partner delivering on commitments" },
  { icon: Award, title: "Customer Satisfaction", description: "Putting client needs at the forefront" },
  { icon: CheckCircle, title: "Engineering Excellence", description: "Technical expertise in every project" },
];

const whyChooseUs = [
  "KNPC approved contractor with regional certifications",
  "Exclusive agent for 40+ leading global manufacturers",
  "In-house fabrication and installation capabilities",
  "Technical expertise across oil, gas, and industrial sectors",
  "Presence in Kuwait and UAE with GCC-wide reach",
  "Proven track record with major EPC clients",
  "Comprehensive quality assurance and TPI services",
  "Dedicated after-sales support and service",
];

const leadership = [
  { name: "Executive Management", role: "Strategic Direction" },
  { name: "Sales & Marketing", role: "Client Relations" },
  { name: "Piping/Mechanical Dept", role: "Technical Operations" },
  { name: "Electrical & Instrumentation", role: "Specialized Services" },
];

export default function AboutPage() {
  return (
    <Layout>
      <PageHeader
        title="About United Engineering"
        description="Your trusted partner for industrial trading, EPC support, and contracting services in the Middle East region."
        breadcrumbs={[{ label: "About Us" }]}
      />

      {/* Company Story */}
      <section className="py-20 bg-background">
        <div className="container mx-auto px-4">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <SectionTitle title="Our Story" />
              <div className="mt-8 space-y-4 text-muted-foreground">
                <p>
                  <strong className="text-foreground">United Engineering General Trading & Contracting Company (UEgtc)</strong> is 
                  a company established in Kuwait, directed by and towards the needs of our customers at the opening 
                  of new markets in Kuwait and area countries that comprise the GCC.
                </p>
                <p>
                  Formed by a <strong className="text-foreground">team of professionals</strong> with wide experience 
                  in different sectors of activity for more than 15 years in Kuwait, which generate important added 
                  value to the services we offer and market knowledge.
                </p>
                <p>
                  Building upon UEgtc's proven track record and extensive experience in Kuwait's refinery, 
                  petrochemical, power, and on/offshore oil and gas sectors, we are now leading the expansion 
                  into the broader MENA market.
                </p>
              </div>
            </div>
            <div className="grid grid-cols-2 gap-4">
              {values.map((value, index) => (
                <div
                  key={index}
                  className="p-6 rounded-xl bg-card border border-border hover:border-accent/50 transition-colors"
                >
                  <div className="w-12 h-12 rounded-lg bg-accent/10 flex items-center justify-center mb-4">
                    <value.icon className="h-6 w-6 text-accent" />
                  </div>
                  <h3 className="text-foreground font-semibold">{value.title}</h3>
                  <p className="mt-2 text-muted-foreground text-sm">{value.description}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Timeline */}
      <section className="py-20 bg-charcoal-light border-y border-border">
        <div className="container mx-auto px-4">
          <SectionTitle
            title="Our Journey"
            subtitle="Key milestones in our growth and development"
            centered
          />

          <div className="mt-16 relative">
            {/* Timeline line */}
            <div className="hidden lg:block absolute left-1/2 top-0 bottom-0 w-0.5 bg-border -translate-x-1/2" />

            <div className="space-y-8 lg:space-y-0">
              {timeline.map((item, index) => (
                <div
                  key={index}
                  className={`lg:flex lg:items-center lg:gap-8 ${
                    index % 2 === 0 ? "lg:flex-row" : "lg:flex-row-reverse"
                  }`}
                >
                  <div className={`lg:w-1/2 ${index % 2 === 0 ? "lg:text-right lg:pr-12" : "lg:pl-12"}`}>
                    <div className="p-6 rounded-xl bg-card border border-border">
                      <div className="text-accent font-bold text-2xl">{item.year}</div>
                      <h3 className="mt-2 text-foreground font-semibold text-lg">{item.title}</h3>
                      <p className="mt-1 text-muted-foreground">{item.description}</p>
                    </div>
                  </div>
                  <div className="hidden lg:flex items-center justify-center w-4 h-4 rounded-full bg-accent z-10 relative">
                    <div className="w-2 h-2 rounded-full bg-background" />
                  </div>
                  <div className="hidden lg:block lg:w-1/2" />
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="py-20 bg-background">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-2 gap-8">
            <div className="p-8 rounded-xl bg-card border border-border">
              <div className="w-14 h-14 rounded-lg bg-accent/10 flex items-center justify-center mb-6">
                <Eye className="h-7 w-7 text-accent" />
              </div>
              <h3 className="text-2xl font-bold text-foreground">Our Vision</h3>
              <p className="mt-4 text-muted-foreground">
                Become the Total Solution Provider (TSP) and Front-runner as plant equipment 
                and materials sales facilitation to EPC clients in the global market. 
                This is our goal and commitment.
              </p>
            </div>
            <div className="p-8 rounded-xl bg-card border border-border">
              <div className="w-14 h-14 rounded-lg bg-accent/10 flex items-center justify-center mb-6">
                <Target className="h-7 w-7 text-accent" />
              </div>
              <h3 className="text-2xl font-bold text-foreground">Our Mission</h3>
              <p className="mt-4 text-muted-foreground">
                To provide the highest level of service to our clients in order to build a sustainable 
                and long-term relationship. Be a reliable partner maintaining excellence and constantly 
                striving to increase its competence to provide the highest level of service.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Leadership */}
      <section className="py-20 bg-charcoal-light border-y border-border">
        <div className="container mx-auto px-4">
          <SectionTitle
            title="Organization"
            subtitle="Our organizational structure ensures efficient delivery"
            centered
          />

          <div className="mt-12 grid grid-cols-2 lg:grid-cols-4 gap-6">
            {leadership.map((member, index) => (
              <div
                key={index}
                className="p-6 rounded-xl bg-card border border-border text-center"
              >
                <div className="w-16 h-16 rounded-full bg-primary/20 flex items-center justify-center mx-auto mb-4">
                  <Users className="h-8 w-8 text-primary" />
                </div>
                <h3 className="text-foreground font-semibold">{member.name}</h3>
                <p className="mt-1 text-muted-foreground text-sm">{member.role}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="py-20 bg-background">
        <div className="container mx-auto px-4">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <SectionTitle title="Why Choose United Engineering?" />
              <p className="mt-6 text-muted-foreground">
                We bring together global partnerships, technical expertise, and local market 
                knowledge to deliver comprehensive industrial solutions.
              </p>
            </div>
            <div className="grid gap-3">
              {whyChooseUs.map((item, index) => (
                <div
                  key={index}
                  className="flex items-center gap-4 p-4 rounded-lg bg-card border border-border"
                >
                  <CheckCircle className="h-5 w-5 text-accent flex-shrink-0" />
                  <span className="text-foreground">{item}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Regional Presence */}
      <section className="py-20 bg-charcoal-light border-t border-border">
        <div className="container mx-auto px-4">
          <SectionTitle
            title="Regional Presence"
            subtitle="Strategically positioned to serve the Middle East market"
            centered
          />

          <div className="mt-12 grid md:grid-cols-2 gap-8">
            <div className="p-8 rounded-xl bg-card border border-border">
              <div className="flex items-center gap-4 mb-6">
                <div className="w-12 h-12 rounded-lg bg-accent/10 flex items-center justify-center">
                  <Building2 className="h-6 w-6 text-accent" />
                </div>
                <div>
                  <h3 className="text-xl font-bold text-foreground">Kuwait</h3>
                  <p className="text-muted-foreground">Headquarters</p>
                </div>
              </div>
              <p className="text-muted-foreground">
                United Engineering General Trading & Contracting Co., W.L.L.
                <br />
                Office #3, Floor 4, Awtad Mall, Block 5, Egaila, Ahmadi Governorate
              </p>
            </div>
            <div className="p-8 rounded-xl bg-card border border-border">
              <div className="flex items-center gap-4 mb-6">
                <div className="w-12 h-12 rounded-lg bg-accent/10 flex items-center justify-center">
                  <Globe className="h-6 w-6 text-accent" />
                </div>
                <div>
                  <h3 className="text-xl font-bold text-foreground">UAE</h3>
                  <p className="text-muted-foreground">Regional Office</p>
                </div>
              </div>
              <p className="text-muted-foreground">
                U.E International Middle East FZE
                <br />
                Office No.: AT 126 First Floor, Atrium Tower, Umm Al Quwain Free Trade Zone
              </p>
            </div>
          </div>
        </div>
      </section>
    </Layout>
  );
}
