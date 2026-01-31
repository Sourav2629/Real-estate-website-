import { Link } from "react-router-dom";
import { Bed, Bath, Square, MapPin } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Property } from "@/data/properties";

interface PropertyCardProps {
  property: Property;
  showRequestInfo?: boolean;
}

export function PropertyCard({ property, showRequestInfo = false }: PropertyCardProps) {
  const formatPrice = (price: number) => {
    return new Intl.NumberFormat("en-US", {
      style: "currency",
      currency: "USD",
      minimumFractionDigits: 0,
      maximumFractionDigits: 0,
    }).format(price);
  };

  return (
    <article className="group bg-card rounded-xl overflow-hidden card-hover">
      {/* Image */}
      <div className="image-hover-zoom aspect-[4/3] relative">
        <img
          src={property.image}
          alt={property.title}
          className="w-full h-full object-cover"
          loading="lazy"
        />
        <div className="absolute top-4 left-4">
          <span className="bg-primary text-primary-foreground px-4 py-2 rounded-lg text-sm font-semibold shadow-lg">
            {formatPrice(property.price)}
          </span>
        </div>
      </div>

      {/* Content */}
      <div className="p-6">
        <h3 className="font-display text-xl font-semibold text-foreground mb-2 group-hover:text-primary transition-colors">
          {property.title}
        </h3>
        
        <div className="flex items-center gap-1 text-muted-foreground mb-4">
          <MapPin className="w-4 h-4" />
          <span className="text-sm">{property.location}</span>
        </div>

        {/* Features */}
        <div className="flex items-center gap-6 text-sm text-muted-foreground mb-4">
          <div className="flex items-center gap-1.5">
            <Bed className="w-4 h-4" />
            <span>{property.beds} Beds</span>
          </div>
          <div className="flex items-center gap-1.5">
            <Bath className="w-4 h-4" />
            <span>{property.baths} Baths</span>
          </div>
          <div className="flex items-center gap-1.5">
            <Square className="w-4 h-4" />
            <span>{property.sqft.toLocaleString()} sqft</span>
          </div>
        </div>

        {showRequestInfo && (
          <p className="text-sm text-muted-foreground mb-4 line-clamp-2">
            {property.description}
          </p>
        )}

        {/* CTA */}
        <Button asChild variant={showRequestInfo ? "gold" : "outline"} className="w-full">
          <Link to="/contact">
            {showRequestInfo ? "Request Info" : "View Details"}
          </Link>
        </Button>
      </div>
    </article>
  );
}
