import { Calendar, Phone, ShieldCheck, Users, TrendingUp } from "lucide-react";
import { Button } from "@/components/ui/button";
import doctorImg from "@/assets/doctor-hero.jpg";

export const Hero = ({ onBook }: { onBook: () => void }) => (
  <section id="home" className="relative pt-10 md:pt-14 pb-10 md:pb-14 overflow-hidden">
    {/* decorative blobs */}
    <div aria-hidden className="absolute inset-0 -z-10">
      <div className="absolute top-20 -left-20 w-96 h-96 rounded-full bg-primary/10 blur-3xl" />
      <div className="absolute bottom-0 right-0 w-[500px] h-[500px] rounded-full bg-secondary/10 blur-3xl" />
      <div className="absolute inset-0 gradient-soft" />
    </div>

    <div className="container grid lg:grid-cols-2 gap-12 lg:gap-8 items-center">
      <div className="space-y-6 animate-fade-in">
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-primary/10 text-primary text-xs font-semibold border border-primary/15">
          <ShieldCheck className="w-3.5 h-3.5" />
          Trusted by 5000+ patients across India
        </div>
        <h1 className="font-display font-bold text-4xl sm:text-5xl lg:text-6xl leading-[1.05] tracking-tight">
          Dr. Arjun Mehta
          <span className="block text-lg sm:text-xl font-medium text-muted-foreground mt-3">
            MBBS, MD (Cardiology), DM, FACC
          </span>
        </h1>
        <p className="text-2xl sm:text-3xl font-display font-semibold gradient-text">
          Expert Care You Can Trust
        </p>
        <p className="text-base sm:text-lg text-muted-foreground max-w-xl leading-relaxed">
          Senior Interventional Cardiologist at D-Code Hospital with 15+ years of experience
          treating complex heart conditions. Compassionate care meets world-class medical expertise.
        </p>

        <div className="flex flex-wrap gap-3 pt-2">
          <Button onClick={onBook} variant="cta" size="xl" className="group">
            <Calendar className="w-5 h-5" />
            Book Appointment
          </Button>
          <Button asChild variant="soft" size="xl">
            <a href="tel:+919876543210">
              <Phone className="w-5 h-5" />
              Call Now
            </a>
          </Button>
        </div>

        <div className="flex items-center gap-6 pt-4 text-xs text-muted-foreground">
          <div className="flex items-center gap-2">
            <div className="flex -space-x-2">
              <div className="w-7 h-7 rounded-full bg-primary/20 border-2 border-background" />
              <div className="w-7 h-7 rounded-full bg-secondary/20 border-2 border-background" />
              <div className="w-7 h-7 rounded-full bg-accent/20 border-2 border-background" />
            </div>
            <span><b className="text-foreground">4.9★</b> from 1,200+ reviews</span>
          </div>
        </div>
      </div>

      <div className="relative animate-fade-in-right">
        <div className="relative aspect-[4/5] max-w-md mx-auto lg:max-w-none">
          {/* gradient frame */}
          <div className="absolute -inset-4 gradient-hero rounded-[2rem] opacity-20 blur-2xl" />
          <div className="relative h-full rounded-[2rem] overflow-hidden shadow-elegant gradient-card border border-border">
            <img
              src={doctorImg}
              alt="Dr. Arjun Mehta, Senior Cardiologist at D-Code Hospital"
              className="w-full h-full object-cover"
              width={1024}
              height={1280}
            />
          </div>

          {/* Floating stats */}
          <div className="absolute -left-3 sm:-left-8 top-12 bg-card rounded-2xl shadow-elegant p-3 sm:p-4 border border-border animate-float">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center">
                <TrendingUp className="w-5 h-5 text-primary" />
              </div>
              <div>
                <div className="font-display font-bold text-lg leading-none">15+</div>
                <div className="text-[10px] text-muted-foreground">Years Experience</div>
              </div>
            </div>
          </div>

          <div className="absolute -right-3 sm:-right-6 top-1/2 bg-card rounded-2xl shadow-elegant p-3 sm:p-4 border border-border animate-float" style={{ animationDelay: "1s" }}>
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-secondary/15 flex items-center justify-center">
                <Users className="w-5 h-5 text-secondary" />
              </div>
              <div>
                <div className="font-display font-bold text-lg leading-none">5000+</div>
                <div className="text-[10px] text-muted-foreground">Patients Treated</div>
              </div>
            </div>
          </div>

          <div className="absolute left-1/2 -translate-x-1/2 -bottom-5 bg-card rounded-2xl shadow-elegant px-5 py-3 border border-border animate-float" style={{ animationDelay: "2s" }}>
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl gradient-cta flex items-center justify-center">
                <ShieldCheck className="w-5 h-5 text-accent-foreground" />
              </div>
              <div>
                <div className="font-display font-bold text-lg leading-none">98%</div>
                <div className="text-[10px] text-muted-foreground">Success Rate</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>
);
