import { Phone } from "lucide-react";

export function MobileCallButton() {
  return (
    <a
      href="tel:+13055551234"
      className="md:hidden fixed bottom-6 right-6 z-50 w-14 h-14 bg-gold rounded-full flex items-center justify-center shadow-xl hover:bg-gold-light transition-all duration-300 hover:scale-105"
      aria-label="Call us"
    >
      <Phone className="w-6 h-6 text-foreground" />
    </a>
  );
}
