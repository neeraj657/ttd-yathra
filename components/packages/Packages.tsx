import React from "react";
import { packagesData } from "@/lib/data/packages";
import { PackageCard } from "./PackageCard";
import { Sparkles, Calendar, ArrowRight } from "lucide-react";
import Link from "next/link";
import { Button } from "@/components/ui/button";

export function Packages() {
  return (
    <section id="packages" className="py-16 sm:py-24 bg-white relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-14 sm:mb-18">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#F4EEE2] border border-[#E8DED1] text-xs font-semibold text-[#75141D] mb-3">
            <Sparkles className="w-3.5 h-3.5 text-[#C98A2C]" />
            <span>Curated Pilgrimage Itineraries</span>
          </div>

          <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-bold text-[#1E1B18] tracking-tight">
            Popular Tirupati <span className="gold-gradient-text">Yatra Packages</span>
          </h2>

          <p className="mt-4 text-base sm:text-lg text-[#5A524A] leading-relaxed">
            Thoughtfully planned multi-day pilgrimage experiences with premium accommodations,
            dedicated AC transport, and personalized darshan guidance.
          </p>
        </div>

        {/* Packages Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 items-stretch">
          {packagesData.map((pkg) => (
            <PackageCard key={pkg.id} pkg={pkg} />
          ))}
        </div>

        {/* Bottom Custom Planning Notice */}
        <div className="mt-14 p-6 sm:p-8 rounded-2xl bg-[#F8F5EE] border border-[#E8DED1] flex flex-col sm:flex-row items-center justify-between gap-6">
          <div className="space-y-1 text-center sm:text-left">
            <h3 className="font-serif text-xl font-bold text-[#1E1B18]">
              Need a Custom Itinerary for a Large Group or Special Pooja?
            </h3>
            <p className="text-sm text-[#6B635B]">
              We tailor custom yatras for weddings, large family groups, and extended temple tours across South India.
            </p>
          </div>
          <Link href="/contact" className="shrink-0 w-full sm:w-auto">
            <Button variant="gold" size="default" className="w-full sm:w-auto font-semibold">
              <span>Request Custom Quote</span>
              <ArrowRight className="w-4 h-4 ml-2" />
            </Button>
          </Link>
        </div>

      </div>
    </section>
  );
}
