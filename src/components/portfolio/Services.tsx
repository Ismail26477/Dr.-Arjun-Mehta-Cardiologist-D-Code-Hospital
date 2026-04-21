import { Calendar, Microscope, Scissors, HeartPulse, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import imgConsultation from "@/assets/service-consultation.jpg";
import imgDiagnosis from "@/assets/service-diagnosis.jpg";
import imgSurgery from "@/assets/service-surgery.jpg";
import imgFollowup from "@/assets/service-followup.jpg";

const services = [
  { icon: Calendar, img: imgConsultation, title: "Consultation", desc: "In-person & video consultations with detailed personalized care plans." },
  { icon: Microscope, img: imgDiagnosis, title: "Diagnosis", desc: "ECG, Echo, TMT, Angiography, and advanced cardiac imaging." },
  { icon: Scissors, img: imgSurgery, title: "Surgery", desc: "Angioplasty, stenting, TAVR & minimally invasive procedures." },
  { icon: HeartPulse, img: imgFollowup, title: "Follow-up Care", desc: "Long-term monitoring, rehabilitation & lifestyle coaching." },
];

export const Services = ({ onBook }: { onBook: () => void }) => (
  <section id="services" className="py-10 md:py-14">
    <div className="container">
      <div className="text-center max-w-2xl mx-auto mb-8">
        <div className="inline-block px-4 py-1.5 rounded-full bg-accent/15 text-accent text-xs font-semibold mb-4">
          SERVICES
        </div>
        <h2 className="font-display font-bold text-3xl md:text-5xl mb-4">
          Complete Care, <span className="gradient-text">Every Step</span>
        </h2>
      </div>

      <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-5">
        {services.map((s, i) => (
          <div
            key={s.title}
            className="group rounded-2xl bg-card border border-border shadow-card hover:shadow-elegant hover:-translate-y-1 transition-smooth flex flex-col overflow-hidden"
            style={{ animationDelay: `${i * 100}ms` }}
          >
            <div className="relative aspect-[4/3] overflow-hidden">
              <img
                src={s.img}
                alt={s.title}
                loading="lazy"
                width={768}
                height={512}
                className="w-full h-full object-cover group-hover:scale-105 transition-smooth duration-500"
              />
              <div className="absolute top-3 left-3 w-10 h-10 rounded-xl gradient-hero flex items-center justify-center shadow-elegant">
                <s.icon className="w-5 h-5 text-primary-foreground" />
              </div>
            </div>
            <div className="p-5 flex flex-col flex-1">
              <h3 className="font-display font-semibold text-lg mb-2">{s.title}</h3>
              <p className="text-sm text-muted-foreground leading-relaxed mb-4 flex-1">{s.desc}</p>
              <Button onClick={onBook} variant="ghost" size="sm" className="self-start text-primary hover:text-primary -ml-3 group-hover:translate-x-1 transition-smooth">
                Book Now <ArrowRight className="w-4 h-4" />
              </Button>
            </div>
          </div>
        ))}
      </div>
    </div>
  </section>
);
