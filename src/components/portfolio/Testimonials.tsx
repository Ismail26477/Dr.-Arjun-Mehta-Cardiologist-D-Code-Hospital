import { useState } from "react";
import { Star, ChevronLeft, ChevronRight, Quote } from "lucide-react";
import p1 from "@/assets/patient-1.jpg";
import p2 from "@/assets/patient-2.jpg";
import p3 from "@/assets/patient-3.jpg";

const reviews = [
  { name: "Priya Sharma", role: "Patient, Mumbai", img: p1, rating: 5, text: "Dr. Mehta saved my mother's life. His diagnosis was precise and the angioplasty was flawless. The compassion he showed our family is rare to find." },
  { name: "Rajesh Kumar", role: "Patient, Delhi", img: p2, rating: 5, text: "After two failed opinions, Dr. Mehta finally identified the real issue. Six months on, I'm back to playing tennis. Forever grateful." },
  { name: "Ananya Iyer", role: "Patient, Bangalore", img: p3, rating: 5, text: "Calm, attentive and never rushed. He explained every step in simple language. The team at D-Code Hospital is exceptional." },
];

export const Testimonials = () => {
  const [i, setI] = useState(0);
  const r = reviews[i];
  const next = () => setI((p) => (p + 1) % reviews.length);
  const prev = () => setI((p) => (p - 1 + reviews.length) % reviews.length);

  return (
    <section id="testimonials" className="py-10 md:py-14">
      <div className="container">
        <div className="text-center max-w-2xl mx-auto mb-8">
          <div className="inline-block px-4 py-1.5 rounded-full bg-secondary/15 text-secondary text-xs font-semibold mb-4">
            TESTIMONIALS
          </div>
          <h2 className="font-display font-bold text-3xl md:text-5xl mb-4">
            Stories of <span className="gradient-text">Trust & Healing</span>
          </h2>
        </div>

        <div className="max-w-3xl mx-auto relative">
          <div className="rounded-3xl gradient-card border border-border shadow-elegant p-8 md:p-12 relative overflow-hidden">
            <Quote className="absolute top-6 right-6 w-20 h-20 text-primary/5" />
            <div className="flex gap-1 mb-5">
              {Array.from({ length: r.rating }).map((_, k) => (
                <Star key={k} className="w-5 h-5 fill-accent text-accent" />
              ))}
            </div>
            <p className="text-lg md:text-xl leading-relaxed font-display font-medium mb-8">
              "{r.text}"
            </p>
            <div className="flex items-center gap-4">
              <img src={r.img} alt={r.name} loading="lazy" width={56} height={56} className="w-14 h-14 rounded-full object-cover ring-2 ring-primary/20" />
              <div>
                <div className="font-display font-semibold">{r.name}</div>
                <div className="text-sm text-muted-foreground">{r.role}</div>
              </div>
            </div>
          </div>

          <div className="flex items-center justify-center gap-4 mt-6">
            <button onClick={prev} aria-label="Previous" className="w-11 h-11 rounded-full bg-card border border-border shadow-soft hover:shadow-elegant hover:bg-primary hover:text-primary-foreground transition-smooth flex items-center justify-center">
              <ChevronLeft className="w-5 h-5" />
            </button>
            <div className="flex gap-2">
              {reviews.map((_, k) => (
                <button
                  key={k}
                  onClick={() => setI(k)}
                  aria-label={`Review ${k + 1}`}
                  className={`h-2 rounded-full transition-smooth ${k === i ? "w-8 bg-primary" : "w-2 bg-border"}`}
                />
              ))}
            </div>
            <button onClick={next} aria-label="Next" className="w-11 h-11 rounded-full bg-card border border-border shadow-soft hover:shadow-elegant hover:bg-primary hover:text-primary-foreground transition-smooth flex items-center justify-center">
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};
