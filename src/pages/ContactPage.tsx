import { useState } from "react";
import { Link } from "react-router-dom";
import { MapPin, Phone, Mail, Send, CheckCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Layout } from "@/components/layout/Layout";
import { PageHeader } from "@/components/layout/PageHeader";
import { toast } from "@/hooks/use-toast";

const offices = [
  {
    country: "Kuwait",
    company: "United Engineering General Trading & Contracting Co., W.L.L.",
    address: "Office #3, Floor 4, Awtad Mall, Block 5, Egaila, Ahmadi Governorate, Kuwait",
    phone: "+965 2284 3398",
    fax: "+965 2384 3395",
    email: "info@uegtc.com",
    departments: [
      { name: "Piping/Mechanical Dept", contact: "Mr. Fakhruddin Obri / Senior Mechanical Engineer", email: "info@uegtc.com" },
      { name: "Electrical & Instrumentation Dept", contact: "Mr. Imtiaz Khan / E&I Manager", email: "imtiaz@uegtc.com" },
    ],
    mapUrl: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3480.5!2d48.0!3d29.1!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMjnCsDA2JzAwLjAiTiA0OMKwMDAnMDAuMCJF!5e0!3m2!1sen!2s!4v1",
  },
  {
    country: "UAE",
    company: "U.E International Middle East FZE",
    address: "Office No.: AT 126 First Floor, Atrium Tower, Umm Al Quwain Free Trade Zone, Al Barqaa, Umm Al Quwain, UAE",
    phone: "+971 52 960 7500",
    email: "ueme02@uegtc.com",
    departments: [
      { name: "Sales & Marketing Manager", contact: "Sreenilav Viswanadhan", email: "ueme02@uegtc.com" },
    ],
    mapUrl: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3580.5!2d55.5!3d25.5!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMjXCsDMwJzAwLjAiTiA1NcKwMzAnMDAuMCJF!5e0!3m2!1sen!2s!4v1",
  },
];

const industries = [
  "Oil & Gas",
  "Petrochemical",
  "Power Generation",
  "Water Treatment",
  "Construction",
  "Other",
];

const interests = [
  "Product Inquiry",
  "Project Quotation",
  "Technical Support",
  "Partnership Opportunity",
  "General Inquiry",
];

export default function ContactPage() {
  const [formSubmitted, setFormSubmitted] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    company: "",
    email: "",
    phone: "",
    industry: "",
    interest: "",
    message: "",
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // In production, this would send to a backend
    setFormSubmitted(true);
    toast({
      title: "Message sent!",
      description: "Thank you for your inquiry. We'll respond within 24 hours.",
    });
  };

  const handleChange = (field: string, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  return (
    <Layout>
      <PageHeader
        title="Contact Us"
        description="Get in touch with our team for inquiries, quotations, or technical support."
        breadcrumbs={[{ label: "Contact" }]}
      />

      <section className="py-16 bg-background">
        <div className="container mx-auto px-4">
          <div className="grid lg:grid-cols-2 gap-12">
            {/* Office Locations */}
            <div className="space-y-8">
              <div>
                <h2 className="text-2xl font-bold text-foreground mb-2">Our Offices</h2>
                <p className="text-muted-foreground">
                  Visit us or get in touch with our regional offices.
                </p>
              </div>

              {offices.map((office, index) => (
                <div
                  key={index}
                  className="p-6 rounded-xl bg-card border border-border"
                >
                  <div className="flex items-center gap-3 mb-4">
                    <div className="w-10 h-10 rounded-lg bg-accent/10 flex items-center justify-center">
                      <MapPin className="h-5 w-5 text-accent" />
                    </div>
                    <div>
                      <h3 className="text-xl font-bold text-foreground">{office.country}</h3>
                      <p className="text-sm text-muted-foreground">{office.company}</p>
                    </div>
                  </div>

                  {/* Map */}
                  <div className="w-full h-48 rounded-lg overflow-hidden bg-secondary mb-4">
                    <iframe
                      src={office.mapUrl}
                      width="100%"
                      height="100%"
                      style={{ border: 0 }}
                      allowFullScreen
                      loading="lazy"
                      referrerPolicy="no-referrer-when-downgrade"
                      title={`${office.country} Office Location`}
                    />
                  </div>

                  <div className="space-y-3 text-sm">
                    <div className="flex items-start gap-3">
                      <MapPin className="h-4 w-4 text-accent mt-1 flex-shrink-0" />
                      <span className="text-muted-foreground">{office.address}</span>
                    </div>
                    <div className="flex items-center gap-3">
                      <Phone className="h-4 w-4 text-accent flex-shrink-0" />
                      <a href={`tel:${office.phone}`} className="text-muted-foreground hover:text-accent transition-colors">
                        {office.phone}
                      </a>
                    </div>
                    <div className="flex items-center gap-3">
                      <Mail className="h-4 w-4 text-accent flex-shrink-0" />
                      <a href={`mailto:${office.email}`} className="text-muted-foreground hover:text-accent transition-colors">
                        {office.email}
                      </a>
                    </div>
                  </div>

                  {/* Departments */}
                  <div className="mt-6 pt-6 border-t border-border">
                    <h4 className="text-foreground font-semibold mb-3">Key Contacts</h4>
                    <div className="space-y-3">
                      {office.departments.map((dept, deptIndex) => (
                        <div key={deptIndex} className="text-sm">
                          <span className="text-accent font-medium">{dept.name}</span>
                          <p className="text-muted-foreground">{dept.contact}</p>
                          <a href={`mailto:${dept.email}`} className="text-muted-foreground hover:text-accent transition-colors">
                            {dept.email}
                          </a>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* Contact Form */}
            <div className="p-8 rounded-xl bg-card border border-border h-fit lg:sticky lg:top-32">
              <h2 className="text-2xl font-bold text-foreground mb-2">Send Us a Message</h2>
              <p className="text-muted-foreground mb-8">
                Fill in the form below and we'll get back to you within 24 hours.
              </p>

              {formSubmitted ? (
                <div className="text-center py-12">
                  <div className="w-16 h-16 rounded-full bg-accent/10 flex items-center justify-center mx-auto mb-6">
                    <CheckCircle className="h-8 w-8 text-accent" />
                  </div>
                  <h3 className="text-xl font-bold text-foreground mb-2">Thank You!</h3>
                  <p className="text-muted-foreground mb-6">
                    Your message has been received. Our team will contact you shortly.
                  </p>
                  <Button variant="outline" onClick={() => setFormSubmitted(false)}>
                    Send Another Message
                  </Button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-6">
                  <div className="grid sm:grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label htmlFor="name">Name *</Label>
                      <Input
                        id="name"
                        required
                        value={formData.name}
                        onChange={(e) => handleChange("name", e.target.value)}
                        placeholder="Your name"
                        className="bg-secondary border-border"
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="company">Company *</Label>
                      <Input
                        id="company"
                        required
                        value={formData.company}
                        onChange={(e) => handleChange("company", e.target.value)}
                        placeholder="Company name"
                        className="bg-secondary border-border"
                      />
                    </div>
                  </div>

                  <div className="grid sm:grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label htmlFor="email">Email *</Label>
                      <Input
                        id="email"
                        type="email"
                        required
                        value={formData.email}
                        onChange={(e) => handleChange("email", e.target.value)}
                        placeholder="your@email.com"
                        className="bg-secondary border-border"
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="phone">Phone *</Label>
                      <Input
                        id="phone"
                        type="tel"
                        required
                        value={formData.phone}
                        onChange={(e) => handleChange("phone", e.target.value)}
                        placeholder="+965 XXXX XXXX"
                        className="bg-secondary border-border"
                      />
                    </div>
                  </div>

                  <div className="grid sm:grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label htmlFor="industry">Industry</Label>
                      <Select value={formData.industry} onValueChange={(value) => handleChange("industry", value)}>
                        <SelectTrigger className="bg-secondary border-border">
                          <SelectValue placeholder="Select industry" />
                        </SelectTrigger>
                        <SelectContent>
                          {industries.map((industry) => (
                            <SelectItem key={industry} value={industry}>
                              {industry}
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="interest">Interest</Label>
                      <Select value={formData.interest} onValueChange={(value) => handleChange("interest", value)}>
                        <SelectTrigger className="bg-secondary border-border">
                          <SelectValue placeholder="Select interest" />
                        </SelectTrigger>
                        <SelectContent>
                          {interests.map((interest) => (
                            <SelectItem key={interest} value={interest}>
                              {interest}
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    </div>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="message">Message *</Label>
                    <Textarea
                      id="message"
                      required
                      value={formData.message}
                      onChange={(e) => handleChange("message", e.target.value)}
                      placeholder="Tell us about your requirements..."
                      rows={5}
                      className="bg-secondary border-border"
                    />
                  </div>

                  <Button
                    type="submit"
                    size="lg"
                    className="w-full bg-accent hover:bg-orange-hover text-accent-foreground"
                  >
                    <Send className="h-5 w-5 mr-2" />
                    Request Proposal
                  </Button>
                </form>
              )}
            </div>
          </div>
        </div>
      </section>
    </Layout>
  );
}
