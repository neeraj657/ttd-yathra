import React from "react";
import { Navbar } from "@/components/navbar/Navbar";
import { Hero } from "@/components/hero/Hero";
import { TrustHighlights } from "@/components/trust/TrustHighlights";
import { Services } from "@/components/services/Services";
import { Packages } from "@/components/packages/Packages";
import { WhyChooseUs } from "@/components/why-choose-us/WhyChooseUs";
import { ThreeScene } from "@/components/three-scene/ThreeScene";
import { Destinations } from "@/components/destinations/Destinations";
import { HowItWorks } from "@/components/how-it-works/HowItWorks";
import { Testimonials } from "@/components/testimonials/Testimonials";
import { FAQ } from "@/components/faq/FAQ";
import { ContactForm } from "@/components/contact/ContactForm";
import { Footer } from "@/components/footer/Footer";

export default function HomePage() {
  return (
    <div className="flex flex-col min-h-screen">
      <Navbar />
      <main className="flex-1">
        <Hero />
        <TrustHighlights />
        <Services />
        <Packages />
        <WhyChooseUs />
        <ThreeScene />
        <Destinations />
        <HowItWorks />
        <Testimonials />
        <FAQ />
        <ContactForm />
      </main>
      <Footer />
    </div>
  );
}
