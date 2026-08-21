import React from "react";
import { Navbar } from "@/components/navbar/Navbar";
import { Footer } from "@/components/footer/Footer";
import { packagesData } from "@/lib/data/packages";
import { PackageCard } from "@/components/packages/PackageCard";
import { Sparkles, ShieldCheck, CheckCircle2, Phone, Calendar } from "lucide-react";
import Link from "next/link";
import { Button } from "@/components/ui/button";

export const metadata = {
  title: "Pilgrimage Packages | TTD Yatra Tirupati",
  description: "Browse 2-Day, 3-Day, and 4-Day all-inclusive Tirupati darshan packages with verified hotel stays, AC vehicles, and guided pilgrimage.",
};

export default function PackagesPage() {
  return (
    <div className="flex flex-col min-h-screen">
      <Navbar />
      <main className="flex-1 bg-[#FDFBF7] py-12 sm:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          {/* Header */}
          <div className="text-center max-w-3xl mx-auto mb-16">
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#F4EEE2] border border-[#E8DED1] text-xs font-semibold text-[#75141D] mb-3">
              <Calendar className="w-3.5 h-3.5 text-[#C98A2C]" />
              <span>All-Inclusive Pilgrimage Plans</span>
            </div>

            <h1 className="font-serif text-4xl sm:text-5xl font-bold text-[#1E1B18] tracking-tight">
              Tirupati <span className="gold-gradient-text">Yatra Packages</span>
            </h1>

            <p className="mt-4 text-base sm:text-lg text-[#5A524A] leading-relaxed">
              Every package is designed with devotee comfort at heart. Includes verified
              hotel stays, dedicated AC transport, ghat toll permits, and local coordination.
            </p>
          </div>

          {/* Package Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {packagesData.map((pkg) => (
              <PackageCard key={pkg.id} pkg={pkg} />
            ))}
          </div>

          {/* Comparison / Assurance Grid */}
          <div className="mt-20 p-8 rounded-3xl bg-white border border-[#E8DED1] shadow-sm">
            <h2 className="font-serif text-2xl font-bold text-center text-[#1E1B18] mb-8">
              What Comes Standard in Every TTD Yatra Package
            </h2>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              <div className="p-4 rounded-2xl bg-[#FAF7F0] border border-[#E8DED1]">
                <h3 className="font-serif text-base font-bold text-[#75141D] mb-1">
                  Private Sanitized Vehicle
                </h3>
                <p className="text-xs text-[#5A524A]">
                  Dedicated AC Sedan / SUV exclusively for your family with experienced ghat drivers.
                </p>
              </div>

              <div className="p-4 rounded-2xl bg-[#FAF7F0] border border-[#E8DED1]">
                <h3 className="font-serif text-base font-bold text-[#75141D] mb-1">
                  Pure Veg Dining & Stays
                </h3>
                <p className="text-xs text-[#5A524A]">
                  Handpicked clean accommodations with pure vegetarian South Indian breakfast included.
                </p>
              </div>

              <div className="p-4 rounded-2xl bg-[#FAF7F0] border border-[#E8DED1]">
                <h3 className="font-serif text-base font-bold text-[#75141D] mb-1">
                  Senior Citizen Support
                </h3>
                <p className="text-xs text-[#5A524A]">
                  Patience and special assistance for elders, wheelchairs, and lift-accessible rooms.
                </p>
              </div>

              <div className="p-4 rounded-2xl bg-[#FAF7F0] border border-[#E8DED1]">
                <h3 className="font-serif text-base font-bold text-[#75141D] mb-1">
                  24/7 Tirupati Desk
                </h3>
                <p className="text-xs text-[#5A524A]">
                  On-ground assistance manager in Tirupati ready to assist at any moment.
                </p>
              </div>
            </div>

            <div className="mt-8 text-center">
              <Link href="/contact">
                <Button variant="gold" size="lg">
                  Customize a Yatra Plan for My Family
                </Button>
              </Link>
            </div>
          </div>

        </div>
      </main>
      <Footer />
    </div>
  );
}
