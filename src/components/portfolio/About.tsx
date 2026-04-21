import { Award, GraduationCap, Briefcase, BookOpen } from "lucide-react";

const timeline = [
  { year: "2008", title: "MBBS", place: "AIIMS, New Delhi", icon: GraduationCap },
  { year: "2012", title: "MD — Internal Medicine", place: "PGI Chandigarh", icon: GraduationCap },
  { year: "2015", title: "DM — Cardiology", place: "CMC Vellore", icon: BookOpen },
  { year: "2018", title: "Senior Consultant", place: "Apollo Hospitals", icon: Briefcase },
  { year: "2024", title: "Head of Cardiology", place: "D-Code Hospital", icon: Award },
];

const awards = [
  "Best Cardiologist 2023 — Indian Medical Association",
  "Excellence in Patient Care 2022",
  "Young Innovator Award — Cardiology Society of India",
  "Fellow, American College of Cardiology (FACC)",
];

export const About = () => (
  <section id="about" className="py-10 md:py-14">
    <div className="container">
      <div className="text-center max-w-2xl mx-auto mb-10">
        <div className="inline-block px-4 py-1.5 rounded-full bg-secondary/15 text-secondary text-xs font-semibold mb-4">
          ABOUT THE DOCTOR
        </div>
        <h2 className="font-display font-bold text-3xl md:text-5xl mb-4">
          A Journey of <span className="gradient-text">Healing & Excellence</span>
        </h2>
        <p className="text-muted-foreground">
          15+ years of dedicated cardiac care, blending the latest medical advancements
          with the warmth of personal attention every patient deserves.
        </p>
      </div>

      <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-start">
        {/* Timeline */}
        <div className="relative">
          <div className="absolute left-5 top-2 bottom-2 w-px bg-gradient-to-b from-primary via-secondary to-accent" />
          <div className="space-y-8">
            {timeline.map((item, i) => (
              <div key={i} className="relative flex gap-5 group">
                <div className="relative z-10 w-10 h-10 rounded-xl gradient-hero flex items-center justify-center shadow-elegant shrink-0 group-hover:scale-110 transition-smooth">
                  <item.icon className="w-5 h-5 text-primary-foreground" />
                </div>
                <div className="pt-1 pb-2">
                  <div className="text-xs font-semibold text-accent">{item.year}</div>
                  <div className="font-display font-semibold text-lg">{item.title}</div>
                  <div className="text-sm text-muted-foreground">{item.place}</div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Bio + awards */}
        <div className="space-y-6">
          <div className="rounded-2xl gradient-card border border-border shadow-card p-6 md:p-8">
            <h3 className="font-display font-bold text-xl mb-3">Compassion-led, evidence-based care</h3>
            <p className="text-muted-foreground leading-relaxed mb-3">
              Dr. Arjun Mehta is a board-certified Interventional Cardiologist specializing in complex
              coronary interventions, structural heart disease, and preventive cardiology. He has
              performed over 3,500 angioplasties with one of the highest first-time success rates in the country.
            </p>
            <p className="text-muted-foreground leading-relaxed">
              He believes that great medicine is built on listening — making every consultation
              feel personal, transparent, and unhurried.
            </p>
          </div>

          <div>
            <h4 className="font-display font-semibold text-base mb-4 flex items-center gap-2">
              <Award className="w-4 h-4 text-accent" />
              Awards & Recognition
            </h4>
            <div className="grid sm:grid-cols-2 gap-3">
              {awards.map((a) => (
                <div key={a} className="flex gap-3 p-3 rounded-xl bg-muted/50 border border-border text-sm">
                  <div className="w-1.5 h-1.5 rounded-full bg-accent mt-2 shrink-0" />
                  <span>{a}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>
);
