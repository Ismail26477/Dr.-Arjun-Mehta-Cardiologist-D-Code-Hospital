import { Heart, Brain, Bone, Stethoscope, Activity, Baby } from "lucide-react";
import interventionalImg from "@/assets/spec-interventional.jpg";
import preventiveImg from "@/assets/spec-preventive.jpg";
import neuroImg from "@/assets/spec-neuro.jpg";
import structuralImg from "@/assets/spec-structural.jpg";
import generalImg from "@/assets/spec-general.jpg";
import pediatricImg from "@/assets/spec-pediatric.jpg";

const items = [
  { icon: Heart,       img: interventionalImg, title: "Interventional Cardiology", desc: "Angioplasty, stenting & complex coronary interventions." },
  { icon: Activity,    img: preventiveImg,     title: "Preventive Cardiology",     desc: "Risk assessment & lifestyle plans to prevent heart disease." },
  { icon: Brain,       img: neuroImg,          title: "Stroke & Neuro-Cardiac",    desc: "Integrated care for cardiac-related neurological events." },
  { icon: Bone,        img: structuralImg,     title: "Structural Heart",          desc: "TAVR, valve repair & advanced structural procedures." },
  { icon: Stethoscope, img: generalImg,        title: "General Medicine",          desc: "Comprehensive consultations & second opinions." },
  { icon: Baby,        img: pediatricImg,      title: "Pediatric Cardiac Screening", desc: "Early detection of congenital heart conditions in children." },
];

export const Specializations = () => (
  <section id="specializations" className="py-10 md:py-14 bg-muted/40">
    <div className="container">
      <div className="text-center max-w-2xl mx-auto mb-8">
        <div className="inline-block px-4 py-1.5 rounded-full bg-primary/10 text-primary text-xs font-semibold mb-4">
          SPECIALIZATIONS
        </div>
        <h2 className="font-display font-bold text-3xl md:text-5xl mb-4">
          Areas of <span className="gradient-text">Expertise</span>
        </h2>
        <p className="text-muted-foreground">Advanced subspecialty care across the cardiovascular spectrum.</p>
      </div>

      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
        {items.map((it) => (
          <article
            key={it.title}
            className="group relative rounded-2xl overflow-hidden border border-border shadow-card hover:shadow-elegant hover:-translate-y-1 transition-smooth bg-card"
          >
            <div className="relative h-56 overflow-hidden">
              <img
                src={it.img}
                alt={it.title}
                width={800}
                height={600}
                loading="lazy"
                className="absolute inset-0 w-full h-full object-cover group-hover:scale-110 transition-smooth duration-500"
              />
              {/* Bottom-up dark gradient so the title stays readable */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent" />
              <div className="absolute top-3 left-3 w-11 h-11 rounded-xl bg-background/90 backdrop-blur-md text-primary flex items-center justify-center shadow-soft">
                <it.icon className="w-5 h-5" />
              </div>
              <h3 className="absolute bottom-3 left-4 right-4 font-display font-semibold text-lg text-white [text-shadow:0_2px_6px_rgba(0,0,0,0.6)]">
                {it.title}
              </h3>
            </div>
            <div className="p-5">
              <p className="text-sm text-muted-foreground leading-relaxed">{it.desc}</p>
            </div>
          </article>
        ))}
      </div>
    </div>
  </section>
);
