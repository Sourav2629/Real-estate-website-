import { Link } from "react-router-dom";
import { ArrowRight, Check } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Layout } from "@/components/layout/Layout";
import { StatCard } from "@/components/StatCard";
import realtorPortrait from "@/assets/realtor-portrait.jpg";

const stats = [
  { value: "250+", label: "Homes Sold" },
  { value: "98%", label: "Client Satisfaction" },
  { value: "$150M+", label: "Total Sales Volume" },
  { value: "12+", label: "Years Experience" },
];

const expertise = [
  "Luxury Waterfront Properties",
  "First-Time Homebuyers",
  "Investment Properties",
  "Relocation Assistance",
  "Market Analysis & Pricing",
  "Negotiation Expertise",
];

const About = () => {
  return (
    <Layout>
      <title>About Alexandra Chen | Coastal Nest Realty</title>
      <meta name="description" content="Meet Alexandra Chen, your trusted Miami real estate expert with 12+ years of experience and over 250 homes sold." />

      {/* Hero */}
      <section className="section-padding">
        <div className="container-custom">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center">
            {/* Image */}
            <div className="relative">
              <div className="aspect-[3/4] rounded-2xl overflow-hidden shadow-2xl">
                <img
                  src={realtorPortrait}
                  alt="Alexandra Chen - Miami Real Estate Expert"
                  className="w-full h-full object-cover"
                />
              </div>
              {/* Decorative element */}
              <div className="absolute -bottom-6 -right-6 w-48 h-48 bg-gold/20 rounded-2xl -z-10" />
            </div>

            {/* Content */}
            <div>
              <span className="text-gold font-semibold tracking-wider uppercase text-sm">
                About Me
              </span>
              <h1 className="font-display text-4xl md:text-5xl font-bold text-foreground mt-3 mb-6">
                Alexandra Chen
              </h1>
              <p className="text-lg text-muted-foreground mb-6 leading-relaxed">
                For over 12 years, I've been helping families across Miami find their perfect homes. What started as a passion for beautiful properties has become my life's mission — to guide clients through one of the most important decisions of their lives.
              </p>
              <p className="text-muted-foreground mb-6 leading-relaxed">
                Born and raised in South Florida, I know every neighborhood, every street, and every hidden gem this vibrant city has to offer. Whether you're searching for a cozy first home in Coral Gables or a stunning waterfront estate in Key Biscayne, I bring the same dedication and expertise to every transaction.
              </p>
              <p className="text-muted-foreground mb-8 leading-relaxed">
                My approach is simple: listen first, then deliver results. I believe in building lasting relationships, not just closing deals. That's why over 80% of my business comes from referrals and repeat clients.
              </p>
              <Button asChild variant="gold" size="lg">
                <Link to="/contact">
                  Work With Me
                  <ArrowRight className="w-4 h-4 ml-2" />
                </Link>
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="bg-secondary py-12">
        <div className="container-custom">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {stats.map((stat) => (
              <StatCard key={stat.label} value={stat.value} label={stat.label} />
            ))}
          </div>
        </div>
      </section>

      {/* Expertise */}
      <section className="section-padding">
        <div className="container-custom">
          <div className="max-w-4xl mx-auto">
            <div className="text-center mb-12">
              <h2 className="font-display text-3xl md:text-4xl font-bold text-foreground mb-4">
                My Areas of Expertise
              </h2>
              <p className="text-muted-foreground text-lg">
                Specialized knowledge to help you succeed in any real estate transaction.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {expertise.map((item) => (
                <div
                  key={item}
                  className="flex items-center gap-4 p-4 bg-secondary rounded-lg"
                >
                  <div className="w-8 h-8 bg-gold/20 rounded-full flex items-center justify-center flex-shrink-0">
                    <Check className="w-4 h-4 text-gold" />
                  </div>
                  <span className="font-medium text-foreground">{item}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="bg-primary py-20">
        <div className="container-custom text-center">
          <h2 className="font-display text-3xl md:text-4xl font-bold text-primary-foreground mb-4">
            Let's Find Your Dream Home
          </h2>
          <p className="text-primary-foreground/90 text-lg mb-8 max-w-2xl mx-auto">
            Ready to take the next step? I'd love to learn about your real estate goals and how I can help.
          </p>
          <Button asChild variant="gold" size="xl">
            <Link to="/contact">
              Schedule a Free Consultation
              <ArrowRight className="w-5 h-5 ml-2" />
            </Link>
          </Button>
        </div>
      </section>
    </Layout>
  );
};

export default About;
