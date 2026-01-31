export interface Property {
  id: string;
  title: string;
  price: number;
  beds: number;
  baths: number;
  sqft: number;
  location: string;
  description: string;
  image: string;
  featured?: boolean;
}

export const properties: Property[] = [
  {
    id: "1",
    title: "Modern Waterfront Estate",
    price: 2850000,
    beds: 5,
    baths: 4,
    sqft: 4200,
    location: "Miami Beach, FL",
    description: "Stunning waterfront property with panoramic ocean views, private dock, and resort-style pool.",
    image: "https://images.unsplash.com/photo-1613490493576-7fde63acd811?w=800&q=80",
    featured: true,
  },
  {
    id: "2",
    title: "Luxury High-Rise Penthouse",
    price: 3200000,
    beds: 4,
    baths: 3,
    sqft: 3800,
    location: "Brickell, Miami",
    description: "Breathtaking penthouse with floor-to-ceiling windows and private rooftop terrace.",
    image: "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=800&q=80",
    featured: true,
  },
  {
    id: "3",
    title: "Mediterranean Villa",
    price: 1950000,
    beds: 4,
    baths: 3,
    sqft: 3500,
    location: "Coral Gables, FL",
    description: "Elegant Mediterranean-style home with lush tropical gardens and heated pool.",
    image: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=800&q=80",
    featured: true,
  },
  {
    id: "4",
    title: "Contemporary Smart Home",
    price: 1475000,
    beds: 3,
    baths: 2,
    sqft: 2800,
    location: "Coconut Grove, FL",
    description: "State-of-the-art smart home featuring open concept design and chef's kitchen.",
    image: "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=800&q=80",
    featured: true,
  },
  {
    id: "5",
    title: "Beachfront Paradise",
    price: 4500000,
    beds: 6,
    baths: 5,
    sqft: 5500,
    location: "Key Biscayne, FL",
    description: "Direct beach access, private guest house, and infinity pool overlooking the ocean.",
    image: "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?w=800&q=80",
  },
  {
    id: "6",
    title: "Art Deco Gem",
    price: 875000,
    beds: 2,
    baths: 2,
    sqft: 1800,
    location: "South Beach, FL",
    description: "Beautifully restored Art Deco condo steps from Ocean Drive.",
    image: "https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?w=800&q=80",
  },
  {
    id: "7",
    title: "Golf Course Estate",
    price: 2100000,
    beds: 5,
    baths: 4,
    sqft: 4000,
    location: "Doral, FL",
    description: "Prestigious estate overlooking championship golf course with private guest suite.",
    image: "https://images.unsplash.com/photo-1600573472550-8090b5e0745e?w=800&q=80",
  },
  {
    id: "8",
    title: "Urban Loft Living",
    price: 725000,
    beds: 2,
    baths: 2,
    sqft: 1600,
    location: "Wynwood, Miami",
    description: "Industrial-chic loft in the heart of Miami's arts district.",
    image: "https://images.unsplash.com/photo-1600047509807-ba8f99d2cdde?w=800&q=80",
  },
  {
    id: "9",
    title: "Bayfront Mansion",
    price: 5750000,
    beds: 7,
    baths: 6,
    sqft: 7200,
    location: "Venetian Islands, FL",
    description: "Iconic bayfront estate with 100ft of water frontage and private dock.",
    image: "https://images.unsplash.com/photo-1600585154526-990dced4db0d?w=800&q=80",
  },
];

export const testimonials = [
  {
    id: "1",
    name: "Michael & Sarah Thompson",
    location: "Coral Gables",
    text: "Working with Alexandra was an absolute pleasure. She understood exactly what we were looking for and found us our dream home within weeks. Her knowledge of the Miami market is unmatched.",
    rating: 5,
  },
  {
    id: "2",
    name: "David Rodriguez",
    location: "Brickell",
    text: "As a first-time homebuyer, I was nervous about the process. Alexandra guided me every step of the way and negotiated an amazing deal. I couldn't be happier with my new condo!",
    rating: 5,
  },
  {
    id: "3",
    name: "Jennifer & Mark Wilson",
    location: "Miami Beach",
    text: "We sold our home in just 10 days above asking price thanks to Alexandra's marketing expertise. She truly goes above and beyond for her clients.",
    rating: 5,
  },
];

export const stats = [
  { value: "250+", label: "Homes Sold" },
  { value: "98%", label: "Client Satisfaction" },
  { value: "$150M+", label: "Total Sales Volume" },
  { value: "12+", label: "Years Experience" },
];
