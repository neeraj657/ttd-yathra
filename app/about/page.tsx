import React from "react";
import { Navbar } from "@/components/navbar/Navbar";
import { Footer } from "@/components/footer/Footer";
import { Sparkles, Heart, ShieldCheck, Award, MapPin, CheckCircle2, ArrowRight } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { Button } from "@/components/ui/button";

export const metadata = {
  title: "About Us & Local Heritage | TTD Yatra Tirupati",
  description: "Learn about TTD Yatra's mission to serve Lord Venkateswara's devotees with authentic guidance, reliable local logistics, and compassionate care.",
};

export default function AboutPage() {
  return (
    <div className="flex flex-col min-h-screen">
      <Navbar />
      <main className="flex-1 bg-[#FDFBF7] py-12 sm:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
          
          {/* Header Banner */}
          <div className="text-center max-w-3xl mx-auto">
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#F4EEE2] border border-[#E8DED1] text-xs font-semibold text-[#75141D] mb-3">
              <Sparkles className="w-3.5 h-3.5 text-[#C98A2C]" />
              <span>Devotion &bull; Reliability &bull; Service</span>
            </div>

            <h1 className="font-serif text-4xl sm:text-5xl font-bold text-[#1E1B18] tracking-tight">
              Rooted in the Sacred Soil of <span className="gold-gradient-text">Tirupati</span>
            </h1>

            <p className="mt-4 text-base sm:text-lg text-[#5A524A] leading-relaxed">
              Founded by passionate locals with generational ties to the holy city of Tirupati,
              TTD Yatra was established with one spiritual resolve: to ensure every devotee visits
              Lord Venkateswara with peace, respect, and zero logistical worry.
            </p>
          </div>

          {/* Story & Image Section */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center bg-white p-8 sm:p-12 rounded-3xl border border-[#E8DED1] shadow-sm">
            <div className="lg:col-span-6 space-y-5">
              <h2 className="font-serif text-3xl font-bold text-[#1E1B18]">
                Our Devotional Philosophy
              </h2>
              <p className="text-sm text-[#5A524A] leading-relaxed">
                For millions across India and the globe, climbing the sacred Seshachalam hills to receive
                the darshan of Lord Balaji is a once-in-a-lifetime journey of deep prayer and hope.
                Yet, navigating changing queue tokens, crowded transit hubs, and uncertain accommodations
                often creates distress, particularly for elderly parents and young children.
              </p>
              <p className="text-sm text-[#5A524A] leading-relaxed">
                We believe your journey should begin and end with devotion, not negotiation.
                Our team handles verified hotel bookings, spotless private vehicles, patient drivers,
                and guidance on temple protocols with transparent honesty.
              </p>

              <div className="grid grid-cols-2 gap-4 pt-4 border-t border-[#E8DED1]">
                <div>
                  <div className="font-serif text-3xl font-bold text-[#75141D]">10+</div>
                  <div className="text-xs text-[#6B635B] mt-0.5">Years Serving Pilgrims</div>
                </div>
                <div>
                  <div className="font-serif text-3xl font-bold text-[#75141D]">50,000+</div>
                  <div className="text-xs text-[#6B635B] mt-0.5">Devotees Guided</div>
                </div>
              </div>
            </div>

            <div className="lg:col-span-6 relative h-96 w-full rounded-2xl overflow-hidden shadow-xl border border-[#E8DED1]">
              <Image
                src="https://images.unsplash.com/photo-1590050752117-238cb0fb12b1?auto=format&fit=crop&w=1200&q=80"
                alt="Tirumala Hills sacred temples"
                fill
                className="object-cover"
              />
            </div>
          </div>

          {/* Pillars of Service */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="p-8 rounded-3xl bg-white border border-[#E8DED1] shadow-xs">
              <div className="w-12 h-12 rounded-xl bg-[#F4EEE2] text-[#75141D] flex items-center justify-center mb-4">
                <Heart className="w-6 h-6" />
              </div>
              <h3 className="font-serif text-xl font-bold text-[#1E1B18] mb-2">
                Elder-First Compassion
              </h3>
              <p className="text-sm text-[#5A524A] leading-relaxed">
                Special arrangements, step-free access, wheelchair support, and unhurried schedules tailored to senior citizens.
              </p>
            </div>

            <div className="p-8 rounded-3xl bg-white border border-[#E8DED1] shadow-xs">
              <div className="w-12 h-12 rounded-xl bg-[#F4EEE2] text-[#75141D] flex items-center justify-center mb-4">
                <ShieldCheck className="w-6 h-6" />
              </div>
              <h3 className="font-serif text-xl font-bold text-[#1E1B18] mb-2">
                Uncompromising Trust
              </h3>
              <p className="text-sm text-[#5A524A] leading-relaxed">
                No hidden surcharges, no surprise driver fees, and complete transparency in every itinerary and receipt.
              </p>
            </div>

            <div className="p-8 rounded-3xl bg-white border border-[#E8DED1] shadow-xs">
              <div className="w-12 h-12 rounded-xl bg-[#F4EEE2] text-[#75141D] flex items-center justify-center mb-4">
                <MapPin className="w-6 h-6" />
              </div>
              <h3 className="font-serif text-xl font-bold text-[#1E1B18] mb-2">
                Local On-Ground Desk
              </h3>
              <p className="text-sm text-[#5A524A] leading-relaxed">
                A permanent physical office at Alipiri Bypass Road ensuring real local human support from the moment you arrive.
              </p>
            </div>
          </div>

          {/* CTA Box */}
          <div className="p-8 sm:p-12 rounded-3xl temple-gradient text-white text-center sm:text-left flex flex-col sm:flex-row items-center justify-between gap-6 shadow-2xl">
            <div>
              <h3 className="font-serif text-2xl sm:text-3xl font-bold">
                Experience the Divine Grace of Tirupati
              </h3>
              <p className="text-sm text-white/80 mt-1">
                Speak with our Tirupati yatra coordinator today to begin planning your pilgrimage.
              </p>
            </div>
            <Link href="/contact" className="shrink-0">
              <Button variant="gold" size="lg">
                Plan My Yatra Now
                <ArrowRight className="w-4 h-4 ml-2" />
              </Button>
            </Link>
          </div>

        </div>
      </main>
      <Footer />
    </div>
  );
}
