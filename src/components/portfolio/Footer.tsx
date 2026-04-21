import { Stethoscope, Facebook, Instagram, Linkedin, Twitter } from "lucide-react";

export const Footer = () => (
  <footer className="bg-foreground text-background pt-16 pb-8 mt-10">
    <div className="container">
      <div className="grid md:grid-cols-4 gap-10 mb-12">
        <div className="md:col-span-2">
          <div className="flex items-center gap-2.5 mb-4">
            <div className="w-10 h-10 rounded-xl gradient-hero flex items-center justify-center">
              <Stethoscope className="w-5 h-5 text-primary-foreground" />
            </div>
            <div>
              <div className="font-display font-bold text-lg">D-Code Hospital</div>
              <div className="text-xs opacity-70">Dr. Arjun Mehta — Cardiology</div>
            </div>
          </div>
          <p className="text-sm opacity-70 max-w-md leading-relaxed">
            World-class cardiac care delivered with empathy. Trusted by 5000+ families across India.
          </p>
          <div className="flex gap-3 mt-5">
            {[Facebook, Instagram, Linkedin, Twitter].map((Icon, i) => (
              <a key={i} href="#" aria-label="social" className="w-9 h-9 rounded-full bg-background/10 hover:bg-primary transition-smooth flex items-center justify-center">
                <Icon className="w-4 h-4" />
              </a>
            ))}
          </div>
        </div>
        <div>
          <h4 className="font-display font-semibold mb-4 text-sm">Quick Links</h4>
          <ul className="space-y-2 text-sm opacity-70">
            {["About", "Specializations", "Services", "Testimonials", "Blog"].map((l) => (
              <li key={l}><a href={`#${l.toLowerCase()}`} className="hover:text-primary-glow transition-smooth">{l}</a></li>
            ))}
          </ul>
        </div>
        <div>
          <h4 className="font-display font-semibold mb-4 text-sm">Services</h4>
          <ul className="space-y-2 text-sm opacity-70">
            {["Consultation", "Diagnosis", "Surgery", "Follow-up Care", "Emergency"].map((l) => (
              <li key={l}><a href="#services" className="hover:text-primary-glow transition-smooth">{l}</a></li>
            ))}
          </ul>
        </div>
      </div>
      <div className="pt-6 border-t border-background/10 flex flex-col md:flex-row gap-3 justify-between items-center text-xs opacity-60">
        <p>© {new Date().getFullYear()} D-Code Hospital. All rights reserved.</p>
        <p>Designed for premium patient experience.</p>
      </div>
    </div>
  </footer>
);
