import { useState } from "react";
import { Header } from "@/components/portfolio/Header";
import { HeroBanner } from "@/components/portfolio/HeroBanner";
import { Hero } from "@/components/portfolio/Hero";
import { About } from "@/components/portfolio/About";
import { Specializations } from "@/components/portfolio/Specializations";
import { Services } from "@/components/portfolio/Services";
import { Stats } from "@/components/portfolio/Stats";
import { Testimonials } from "@/components/portfolio/Testimonials";
import { VideoIntro } from "@/components/portfolio/VideoIntro";
import { Blog } from "@/components/portfolio/Blog";
import { Contact } from "@/components/portfolio/Contact";
import { Footer } from "@/components/portfolio/Footer";
import { Chatbot } from "@/components/portfolio/Chatbot";
import { BookingDialog } from "@/components/portfolio/BookingDialog";
import { WhatsAppFloat } from "@/components/portfolio/WhatsAppFloat";

const Index = () => {
  const [bookOpen, setBookOpen] = useState(false);
  const openBook = () => setBookOpen(true);

  // JSON-LD Structured Data
  const ldJson = {
    "@context": "https://schema.org",
    "@type": "Physician",
    name: "Dr. Arjun Mehta",
    medicalSpecialty: "Cardiology",
    worksFor: { "@type": "Hospital", name: "D-Code Hospital" },
    address: { "@type": "PostalAddress", addressLocality: "Mumbai", addressCountry: "IN" },
    telephone: "+91-98765-43210",
  };

  return (
    <div className="min-h-screen bg-background">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(ldJson) }} />
      <Header onBook={openBook} />
      <main>
        <HeroBanner />
        <Hero onBook={openBook} />
        <Stats />
        <About />
        <Specializations />
        <Services onBook={openBook} />
        <VideoIntro />
        <Testimonials />
        <Blog />
        <Contact />
      </main>
      <Footer />
      <Chatbot />
      <WhatsAppFloat />
      <BookingDialog open={bookOpen} onOpenChange={setBookOpen} />
    </div>
  );
};

export default Index;
