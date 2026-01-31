import { Star } from "lucide-react";

interface TestimonialCardProps {
  name: string;
  location: string;
  text: string;
  rating: number;
}

export function TestimonialCard({ name, location, text, rating }: TestimonialCardProps) {
  return (
    <article className="bg-card p-8 rounded-xl card-hover">
      {/* Stars */}
      <div className="flex gap-1 mb-4">
        {Array.from({ length: rating }).map((_, i) => (
          <Star key={i} className="w-5 h-5 fill-gold text-gold" />
        ))}
      </div>

      {/* Quote */}
      <blockquote className="text-muted-foreground leading-relaxed mb-6">
        "{text}"
      </blockquote>

      {/* Author */}
      <div>
        <p className="font-display font-semibold text-foreground">{name}</p>
        <p className="text-sm text-muted-foreground">{location}</p>
      </div>
    </article>
  );
}
