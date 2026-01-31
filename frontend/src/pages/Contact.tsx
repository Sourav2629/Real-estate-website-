import { Phone, Mail, MapPin, Clock } from "lucide-react";
import { Layout } from "@/components/layout/Layout";
import { ContactForm } from "@/components/ContactForm";

const contactInfo = [
  {
    icon: Phone,
    label: "Phone",
    value: "(305) 555-1234",
    href: "tel:+13055551234",
  },
  {
    icon: Mail,
    label: "Email",
    value: "alexandra@coastalnestrealty.com",
    href: "mailto:alexandra@coastalnestrealty.com",
  },
  {
    icon: MapPin,
    label: "Office",
    value: "1200 Brickell Avenue, Suite 400\nMiami, FL 33131",
    href: "https://maps.google.com/?q=1200+Brickell+Avenue+Miami+FL",
  },
  {
    icon: Clock,
    label: "Hours",
    value: "Mon - Sat: 9AM - 7PM\nSunday: By Appointment",
    href: null,
  },
];

const Contact = () => {
  return (
    <Layout>
      <title>Contact | Coastal Nest Realty</title>
      <meta name="description" content="Get in touch with Alexandra Chen for all your Miami real estate needs. Schedule a free consultation today." />

      {/* Hero */}
      <section className="bg-secondary py-16 md:py-24">
        <div className="container-custom text-center">
          <h1 className="font-display text-4xl md:text-5xl font-bold text-foreground mb-4">
            Get In Touch
          </h1>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            Ready to start your real estate journey? I'm here to help you every step of the way.
          </p>
        </div>
      </section>

      {/* Contact Section */}
      <section className="section-padding">
        <div className="container-custom">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20">
            {/* Form */}
            <div>
              <h2 className="font-display text-2xl font-bold text-foreground mb-6">
                Send Me a Message
              </h2>
              <ContactForm />
            </div>

            {/* Contact Info */}
            <div>
              <h2 className="font-display text-2xl font-bold text-foreground mb-6">
                Contact Information
              </h2>
              <div className="space-y-6 mb-10">
                {contactInfo.map((item) => (
                  <div key={item.label} className="flex items-start gap-4">
                    <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center flex-shrink-0">
                      <item.icon className="w-5 h-5 text-primary" />
                    </div>
                    <div>
                      <p className="font-semibold text-foreground mb-1">{item.label}</p>
                      {item.href ? (
                        <a
                          href={item.href}
                          target={item.href.startsWith("http") ? "_blank" : undefined}
                          rel={item.href.startsWith("http") ? "noopener noreferrer" : undefined}
                          className="text-muted-foreground hover:text-primary transition-colors whitespace-pre-line"
                        >
                          {item.value}
                        </a>
                      ) : (
                        <p className="text-muted-foreground whitespace-pre-line">{item.value}</p>
                      )}
                    </div>
                  </div>
                ))}
              </div>

              {/* Google Maps Embed */}
              <div className="rounded-xl overflow-hidden shadow-lg">
                <iframe
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3593.1239099788654!2d-80.19254312384847!3d25.761680577356897!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x88d9b6823a9b1b1f%3A0x5d6f9f79e8f8c8c8!2s1200%20Brickell%20Ave%2C%20Miami%2C%20FL%2033131!5e0!3m2!1sen!2sus!4v1234567890"
                  width="100%"
                  height="300"
                  style={{ border: 0 }}
                  allowFullScreen
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  title="Office Location"
                  className="w-full"
                />
              </div>
            </div>
          </div>
        </div>
      </section>
    </Layout>
  );
};

export default Contact;
