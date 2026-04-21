import { MapPin, Phone, Mail, MessageCircle, Clock } from "lucide-react";
import { Button } from "@/components/ui/button";

export const Contact = () => (
  <section id="contact" className="py-10 md:py-14">
    <div className="container">
      <div className="text-center max-w-2xl mx-auto mb-8">
        <div className="inline-block px-4 py-1.5 rounded-full bg-secondary/15 text-secondary text-xs font-semibold mb-4">
          CONTACT
        </div>
        <h2 className="font-display font-bold text-3xl md:text-5xl mb-4">
          Visit <span className="gradient-text">D-Code Hospital</span>
        </h2>
      </div>

      <div className="grid lg:grid-cols-2 gap-8 items-stretch">
        <div className="space-y-4">
          <div className="rounded-2xl gradient-card border border-border shadow-card p-6">
            <div className="flex gap-4">
              <div className="w-12 h-12 rounded-xl bg-primary/10 text-primary flex items-center justify-center shrink-0">
                <MapPin className="w-6 h-6" />
              </div>
              <div>
                <h3 className="font-display font-semibold mb-1">Address</h3>
                <p className="text-sm text-muted-foreground">D-Code Hospital, Plot 42, Health City Road,<br />Bandra West, Mumbai — 400050</p>
              </div>
            </div>
          </div>

          <div className="grid sm:grid-cols-2 gap-4">
            <a href="tel:+919876543210" className="rounded-2xl gradient-card border border-border shadow-card p-5 hover:shadow-elegant hover:-translate-y-0.5 transition-smooth">
              <div className="w-10 h-10 rounded-xl bg-primary/10 text-primary flex items-center justify-center mb-3">
                <Phone className="w-5 h-5" />
              </div>
              <div className="text-xs text-muted-foreground">Call directly</div>
              <div className="font-display font-semibold">+91 98765 43210</div>
            </a>
            <a href="mailto:appointments@dcodehospital.com" className="rounded-2xl gradient-card border border-border shadow-card p-5 hover:shadow-elegant hover:-translate-y-0.5 transition-smooth">
              <div className="w-10 h-10 rounded-xl bg-secondary/15 text-secondary flex items-center justify-center mb-3">
                <Mail className="w-5 h-5" />
              </div>
              <div className="text-xs text-muted-foreground">Email us</div>
              <div className="font-display font-semibold text-sm">appointments@dcode.com</div>
            </a>
          </div>

          <div className="rounded-2xl gradient-card border border-border shadow-card p-6">
            <div className="flex gap-4">
              <div className="w-12 h-12 rounded-xl bg-accent/15 text-accent flex items-center justify-center shrink-0">
                <Clock className="w-6 h-6" />
              </div>
              <div>
                <h3 className="font-display font-semibold mb-1">Clinic Hours</h3>
                <p className="text-sm text-muted-foreground">Mon — Sat · 10:00 AM — 7:00 PM<br />Sunday: Emergency only</p>
              </div>
            </div>
          </div>

          <Button asChild variant="whatsapp" size="xl" className="w-full">
            <a href="https://wa.me/919876543210?text=Hi%20Dr.%20Mehta%2C%20I'd%20like%20to%20book%20an%20appointment." target="_blank" rel="noopener noreferrer">
              <MessageCircle className="w-5 h-5" /> Chat on WhatsApp
            </a>
          </Button>
        </div>

        <div className="rounded-2xl overflow-hidden shadow-elegant border border-border min-h-[400px]">
          <iframe
            title="D-Code Hospital location"
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3771.6!2d72.8295!3d19.0596!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMTnCsDAzJzM0LjUiTiA3MsKwNDknNDYuMiJF!5e0!3m2!1sen!2sin!4v1700000000000"
            width="100%"
            height="100%"
            style={{ border: 0, minHeight: 400 }}
            allowFullScreen
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
          />
        </div>
      </div>
    </div>
  </section>
);
