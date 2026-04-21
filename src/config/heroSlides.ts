/**
 * 🎨 EDIT YOUR HERO CAROUSEL SLIDES HERE
 * ---------------------------------------
 * Each slide accepts:
 *  - img         → background image (import from src/assets)
 *  - badge.text  → small pill text at the top
 *  - badge.icon  → lucide-react icon name (string)
 *  - title       → main headline (use \n for line breaks)
 *  - desc        → short supporting line under the title
 *  - cta.label   → button text
 *  - cta.icon    → lucide-react icon name (string)
 *  - cta.href    → "#contact" for scroll | "tel:+91..." | "https://wa.me/..."
 *  - overlay     → tailwind gradient classes for color tint
 *
 * Add or remove slides freely — the carousel adapts automatically.
 */

import banner1 from "@/assets/hero-banner.jpg";
import banner2 from "@/assets/hero-banner-2.jpg";
import banner3 from "@/assets/hero-banner-3.jpg";

export type HeroSlide = {
  img: string;
  badge: { text: string; icon: "ShieldCheck" | "HeartPulse" | "Phone" | "Calendar" | "Sparkles" | "Award" };
  title: string;
  desc: string;
  cta: { label: string; icon: "Calendar" | "Phone" | "MessageCircle" | "ArrowRight"; href: string };
  overlay: string;
};

export const heroSlides: HeroSlide[] = [
  {
    img: banner1,
    badge: { text: "Welcome to D-Code Hospital", icon: "ShieldCheck" },
    title: "Premium Cardiac Care,\nTrusted by Thousands.",
    desc: "Experience world-class treatment from India's leading interventional cardiologist.",
    cta: { label: "Book an Appointment", icon: "Calendar", href: "#contact" },
    overlay: "from-primary/80 via-primary/55 to-secondary/40",
  },
  {
    img: banner2,
    badge: { text: "Free Heart Health Screening", icon: "HeartPulse" },
    title: "Get a Complete\nCardiac Check-up at ₹999",
    desc: "ECG + Echo + Consultation. Limited slots available this month.",
    cta: { label: "Claim Offer", icon: "Calendar", href: "#contact" },
    overlay: "from-secondary/75 via-primary/50 to-primary/70",
  },
  {
    img: banner3,
    badge: { text: "24x7 Emergency Care", icon: "Phone" },
    title: "Cardiac Emergency?\nWe're Always Here.",
    desc: "Round-the-clock cath-lab, ICU and ambulance support for critical heart cases.",
    cta: { label: "Call Now", icon: "Phone", href: "tel:+919876543210" },
    overlay: "from-accent/70 via-primary/55 to-primary/80",
  },
];