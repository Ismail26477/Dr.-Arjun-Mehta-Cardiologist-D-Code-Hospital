import { ArrowRight, Clock } from "lucide-react";
import b1 from "@/assets/blog-1.jpg";
import b2 from "@/assets/blog-2.jpg";
import b3 from "@/assets/blog-3.jpg";

const posts = [
  { img: b1, tag: "Heart Health", title: "5 Early Warning Signs of Heart Disease You Shouldn't Ignore", time: "4 min read" },
  { img: b2, tag: "Nutrition", title: "The Mediterranean Diet: A Cardiologist's Perspective", time: "6 min read" },
  { img: b3, tag: "Lifestyle", title: "How 30 Minutes of Daily Movement Transforms Your Heart", time: "5 min read" },
];

export const Blog = () => (
  <section id="blog" className="py-10 md:py-14 bg-muted/40">
    <div className="container">
      <div className="text-center max-w-2xl mx-auto mb-8">
        <div className="inline-block px-4 py-1.5 rounded-full bg-primary/10 text-primary text-xs font-semibold mb-4">
          HEALTH TIPS
        </div>
        <h2 className="font-display font-bold text-3xl md:text-5xl mb-4">
          From the <span className="gradient-text">Doctor's Desk</span>
        </h2>
      </div>

      <div className="grid md:grid-cols-3 gap-6">
        {posts.map((p) => (
          <article key={p.title} className="group rounded-2xl bg-card border border-border shadow-card overflow-hidden hover:shadow-elegant hover:-translate-y-1 transition-smooth cursor-pointer">
            <div className="aspect-[4/3] overflow-hidden">
              <img src={p.img} alt={p.title} loading="lazy" className="w-full h-full object-cover group-hover:scale-105 transition-smooth duration-500" />
            </div>
            <div className="p-5">
              <div className="flex items-center gap-3 text-xs mb-3">
                <span className="px-2.5 py-1 rounded-full bg-primary/10 text-primary font-semibold">{p.tag}</span>
                <span className="text-muted-foreground flex items-center gap-1"><Clock className="w-3 h-3" />{p.time}</span>
              </div>
              <h3 className="font-display font-semibold text-lg leading-snug mb-3 group-hover:text-primary transition-smooth">{p.title}</h3>
              <span className="text-sm font-semibold text-primary inline-flex items-center gap-1 group-hover:gap-2 transition-smooth">
                Read article <ArrowRight className="w-4 h-4" />
              </span>
            </div>
          </article>
        ))}
      </div>
    </div>
  </section>
);
