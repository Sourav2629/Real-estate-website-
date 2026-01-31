import { Layout } from "@/components/layout/Layout";
import { PropertyCard } from "@/components/PropertyCard";
import { properties } from "@/data/properties";

const Listings = () => {
  return (
    <Layout>
      <title>Property Listings | Coastal Nest Realty</title>
      <meta name="description" content="Browse our curated selection of luxury Miami properties. From waterfront estates to modern condos, find your perfect home." />

      {/* Hero */}
      <section className="bg-secondary py-16 md:py-24">
        <div className="container-custom text-center">
          <h1 className="font-display text-4xl md:text-5xl font-bold text-foreground mb-4">
            Property Listings
          </h1>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            Explore our curated collection of Miami's finest homes. Each property is handpicked for quality, location, and value.
          </p>
        </div>
      </section>

      {/* Listings Grid */}
      <section className="section-padding">
        <div className="container-custom">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {properties.map((property) => (
              <PropertyCard key={property.id} property={property} showRequestInfo />
            ))}
          </div>
        </div>
      </section>
    </Layout>
  );
};

export default Listings;
