import { Play } from "lucide-react";
import { useState } from "react";
import doctorImg from "@/assets/doctor-hero.jpg";

export const VideoIntro = () => {
  const [playing, setPlaying] = useState(false);
  return (
    <section className="py-10 md:py-14 bg-muted/40">
      <div className="container">
        <div className="text-center max-w-2xl mx-auto mb-8">
          <div className="inline-block px-4 py-1.5 rounded-full bg-accent/15 text-accent text-xs font-semibold mb-4">
            MEET DR. MEHTA
          </div>
          <h2 className="font-display font-bold text-3xl md:text-5xl mb-4">
            A Personal <span className="gradient-text">Introduction</span>
          </h2>
        </div>

        <div className="max-w-4xl mx-auto relative aspect-video rounded-3xl overflow-hidden shadow-elegant border border-border group cursor-pointer" onClick={() => setPlaying(true)}>
          {!playing ? (
            <>
              <img src={doctorImg} alt="Dr. Arjun Mehta video introduction" loading="lazy" className="w-full h-full object-cover" />
              <div className="absolute inset-0 bg-gradient-to-t from-primary/60 via-primary/20 to-transparent" />
              <button className="absolute inset-0 flex items-center justify-center" aria-label="Play video">
                <span className="w-20 h-20 md:w-24 md:h-24 rounded-full gradient-cta flex items-center justify-center shadow-cta animate-pulse-glow group-hover:scale-110 transition-smooth">
                  <Play className="w-8 h-8 md:w-10 md:h-10 text-accent-foreground fill-accent-foreground ml-1" />
                </span>
              </button>
              <div className="absolute bottom-6 left-6 right-6 text-primary-foreground">
                <h3 className="font-display font-bold text-xl md:text-2xl">"Why I became a cardiologist"</h3>
                <p className="text-sm opacity-90 mt-1">2 min watch · Dr. Arjun Mehta</p>
              </div>
            </>
          ) : (
            <iframe
              src="https://www.youtube.com/embed/dQw4w9WgXcQ?autoplay=1"
              title="Doctor introduction"
              allow="autoplay; encrypted-media"
              className="w-full h-full"
            />
          )}
        </div>
      </div>
    </section>
  );
};
