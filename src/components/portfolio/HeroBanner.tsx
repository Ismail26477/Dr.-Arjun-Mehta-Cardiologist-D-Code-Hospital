import { useEffect, useState } from "react";
import {
  Calendar, ShieldCheck, ChevronLeft, ChevronRight, Phone,
  HeartPulse, Sparkles, Award, MessageCircle, ArrowRight,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { heroSlides } from "@/config/heroSlides";

const iconMap = {
  ShieldCheck, HeartPulse, Phone, Calendar, Sparkles, Award, MessageCircle, ArrowRight,
} as const;

const slides = heroSlides;

export const HeroBanner = () => {
  const [i, setI] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (paused) return;
    const t = setInterval(() => setI((p) => (p + 1) % slides.length), 5000);
    return () => clearInterval(t);
  }, [paused]);

  const next = () => setI((p) => (p + 1) % slides.length);
  const prev = () => setI((p) => (p - 1 + slides.length) % slides.length);

  return (
    <section
      className="relative pt-16 md:pt-20"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
    >
      <div className="relative h-[280px] sm:h-[360px] md:h-[440px] overflow-hidden">
        {/* Sliding track */}
        <div
          className="flex h-full w-full transition-transform duration-700 ease-in-out"
          style={{ transform: `translateX(-${i * 100}%)` }}
        >
          {slides.map((s, idx) => {
            const BadgeIcon = iconMap[s.badge.icon] ?? ShieldCheck;
            const CtaIcon = iconMap[s.cta.icon] ?? Calendar;
            return (
              <div key={idx} className="relative shrink-0 basis-full h-full">
                <img
                  src={s.img}
                  alt=""
                  className="absolute inset-0 w-full h-full object-cover"
                  width={1920}
                  height={640}
                  loading={idx === 0 ? "eager" : "lazy"}
                />
                <div className="absolute inset-0 bg-gradient-to-r from-black/55 via-black/20 to-transparent" />
                <div className="relative container h-full flex flex-col justify-center text-white">
                  <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-white/20 backdrop-blur-md text-xs font-semibold border border-white/30 w-fit mb-3 md:mb-4 [text-shadow:0_1px_2px_rgba(0,0,0,0.4)]">
                    <BadgeIcon className="w-3.5 h-3.5" />
                    {s.badge.text}
                  </div>
                  <h2 className="font-display font-bold text-2xl sm:text-4xl md:text-5xl leading-tight max-w-2xl whitespace-pre-line [text-shadow:0_2px_8px_rgba(0,0,0,0.5)]">
                    {s.title}
                  </h2>
                  <p className="mt-2 md:mt-3 text-sm sm:text-base max-w-xl [text-shadow:0_1px_4px_rgba(0,0,0,0.5)]">{s.desc}</p>
                  <div className="mt-4 md:mt-5">
                    <Button asChild variant="cta" size="lg">
                      <a href={s.cta.href}>
                        <CtaIcon className="w-5 h-5" /> {s.cta.label}
                      </a>
                    </Button>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Controls */}
        <button
          onClick={prev}
          aria-label="Previous slide"
          className="absolute left-2 md:left-4 top-1/2 -translate-y-1/2 z-20 w-9 h-9 md:w-11 md:h-11 rounded-full bg-white/20 hover:bg-white/30 backdrop-blur-md text-white flex items-center justify-center transition-smooth"
        >
          <ChevronLeft className="w-5 h-5" />
        </button>
        <button
          onClick={next}
          aria-label="Next slide"
          className="absolute right-2 md:right-4 top-1/2 -translate-y-1/2 z-20 w-9 h-9 md:w-11 md:h-11 rounded-full bg-white/20 hover:bg-white/30 backdrop-blur-md text-white flex items-center justify-center transition-smooth"
        >
          <ChevronRight className="w-5 h-5" />
        </button>

        {/* Dots */}
        <div className="absolute bottom-3 md:bottom-5 left-1/2 -translate-x-1/2 z-20 flex gap-2">
          {slides.map((_, k) => (
            <button
              key={k}
              onClick={() => setI(k)}
              aria-label={`Go to slide ${k + 1}`}
              className={`h-2 rounded-full transition-smooth ${k === i ? "w-8 bg-white" : "w-2 bg-white/50 hover:bg-white/70"}`}
            />
          ))}
        </div>
      </div>
    </section>
  );
};