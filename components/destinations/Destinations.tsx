import React from "react";
import { destinationsData } from "@/lib/data/destinations";
import { DestinationCard } from "./DestinationCard";
import { Sparkles, MapPin } from "lucide-react";

export function Destinations() {
  return (
    <section id="destinations" className="py-16 sm:py-24 bg-white relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-14 sm:mb-18">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#F4EEE2] border border-[#E8DED1] text-xs font-semibold text-[#75141D] mb-3">
            <MapPin className="w-3.5 h-3.5 text-[#C98A2C]" />
            <span>Sacred Kshetrams & Sights</span>
          </div>

          <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-bold text-[#1E1B18] tracking-tight">
            More Than a Darshan. <span className="gold-gradient-text">A Journey to Remember.</span>
          </h2>

          <p className="mt-4 text-base sm:text-lg text-[#5A524A] leading-relaxed">
            From the sanctified hills of Tirumala to ancient Shaivite waterfalls and the golden lotus
            temple of Goddess Padmavathi, discover the complete divine circuit.
          </p>
        </div>

        {/* Destinations Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {destinationsData.map((dest) => (
            <DestinationCard key={dest.id} destination={dest} />
          ))}
        </div>

      </div>
    </section>
  );
}
