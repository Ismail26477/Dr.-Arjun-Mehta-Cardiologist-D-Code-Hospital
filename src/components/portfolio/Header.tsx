import { useEffect, useState } from "react";
import { Menu, X, Stethoscope, Phone } from "lucide-react";
import { Button } from "@/components/ui/button";

const links = [
  { href: "#home", label: "Home" },
  { href: "#about", label: "About" },
  { href: "#specializations", label: "Specializations" },
  { href: "#services", label: "Services" },
  { href: "#testimonials", label: "Testimonials" },
  { href: "#blog", label: "Blog" },
  { href: "#contact", label: "Contact" },
];

export const Header = ({ onBook }: { onBook: () => void }) => {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-smooth ${
        scrolled ? "bg-background/85 backdrop-blur-xl shadow-soft" : "bg-transparent"
      }`}
    >
      <div className="container grid grid-cols-[auto_auto_auto] lg:grid-cols-[1fr_auto_1fr] items-center h-16 md:h-20 gap-3 md:gap-6">
        {/* LEFT (desktop): Logo + Name */}
        <a href="#home" className="hidden lg:flex items-center gap-2.5 group justify-self-start shrink-0">
          <div className="w-10 h-10 rounded-xl gradient-hero flex items-center justify-center shadow-elegant group-hover:scale-110 transition-smooth shrink-0">
            <Stethoscope className="w-5 h-5 text-primary-foreground" />
          </div>
          <div className="leading-tight text-left whitespace-nowrap">
            <div className="font-display font-bold text-lg">D-Code Hospital</div>
            <div className="text-[11px] text-primary font-medium -mt-0.5">Dr. Arjun Mehta</div>
          </div>
        </a>

        {/* Mobile menu button */}
        <button
          onClick={() => setOpen((o) => !o)}
          className="lg:hidden w-10 h-10 rounded-full hover:bg-muted flex items-center justify-center justify-self-start"
          aria-label="Menu"
        >
          {open ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
        </button>

        {/* CENTER (desktop): Navigation | (mobile): Logo + Name */}
        <nav className="hidden lg:flex items-center gap-1 justify-self-center min-w-0">
          {links.map((l) => (
            <a
              key={l.href}
              href={l.href}
              className="px-2 xl:px-3 py-2 text-sm font-medium text-foreground/70 hover:text-primary transition-smooth relative after:content-[''] after:absolute after:left-2 xl:after:left-3 after:right-2 xl:after:right-3 after:bottom-1 after:h-0.5 after:bg-primary after:scale-x-0 hover:after:scale-x-100 after:origin-left after:transition-transform whitespace-nowrap"
            >
              {l.label}
            </a>
          ))}
        </nav>
        <a href="#home" className="lg:hidden flex items-center gap-2.5 group justify-self-center shrink-0">
          <div className="w-9 h-9 rounded-xl gradient-hero flex items-center justify-center shadow-elegant group-hover:scale-110 transition-smooth shrink-0">
            <Stethoscope className="w-5 h-5 text-primary-foreground" />
          </div>
          <div className="leading-tight text-left whitespace-nowrap">
            <div className="font-display font-bold text-sm">D-Code Hospital</div>
            <div className="text-[10px] text-primary font-medium -mt-0.5">Dr. Arjun Mehta</div>
          </div>
        </a>

        {/* RIGHT: Call button */}
        <div className="flex items-center gap-2 justify-self-end">
          <Button asChild variant="cta" size="sm" className="hidden sm:inline-flex">
            <a href="tel:+919876543210"><Phone className="w-4 h-4" /> Call Now</a>
          </Button>
          <Button asChild variant="cta" size="sm" className="sm:hidden">
            <a href="tel:+919876543210" aria-label="Call now"><Phone className="w-4 h-4" /> Call</a>
          </Button>
        </div>
      </div>

      {open && (
        <div className="lg:hidden border-t border-border bg-background/95 backdrop-blur-xl animate-fade-in">
          <nav className="container py-4 flex flex-col gap-1">
            {links.map((l) => (
              <a
                key={l.href}
                href={l.href}
                onClick={() => setOpen(false)}
                className="px-3 py-3 rounded-lg text-sm font-medium hover:bg-muted transition-smooth"
              >
                {l.label}
              </a>
            ))}
            <Button asChild variant="cta" className="mt-2">
              <a href="tel:+919876543210" onClick={() => setOpen(false)}>
                <Phone className="w-4 h-4" /> Call Now
              </a>
            </Button>
          </nav>
        </div>
      )}
    </header>
  );
};
