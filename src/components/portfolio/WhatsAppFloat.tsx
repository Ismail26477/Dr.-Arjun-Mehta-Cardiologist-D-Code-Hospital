import { MessageCircle } from "lucide-react";

export const WhatsAppFloat = () => (
  <a
    href="https://wa.me/919876543210?text=Hi%20Dr.%20Mehta%2C%20I'd%20like%20to%20book%20an%20appointment."
    target="_blank"
    rel="noopener noreferrer"
    aria-label="Chat on WhatsApp"
    className="fixed bottom-5 right-5 z-40 group"
  >
    <span className="absolute inset-0 rounded-full bg-[hsl(142_70%_45%)] animate-ping opacity-30" />
    <span className="relative flex items-center justify-center w-14 h-14 rounded-full bg-[hsl(142_70%_45%)] hover:bg-[hsl(142_70%_40%)] text-white shadow-elegant hover:shadow-glow transition-smooth group-hover:scale-110">
      <MessageCircle className="w-7 h-7" />
    </span>
    <span className="absolute left-full ml-3 top-1/2 -translate-y-1/2 hidden md:block whitespace-nowrap bg-card border border-border text-foreground text-xs font-semibold px-3 py-1.5 rounded-full shadow-soft opacity-0 group-hover:opacity-100 transition-smooth pointer-events-none">
      Chat with us
    </span>
  </a>
);