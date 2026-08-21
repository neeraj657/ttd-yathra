import React from "react";
import { servicesData } from "@/lib/data/services";
import { ServiceCard } from "./ServiceCard";
import { Sparkles } from "lucide-react";

export function Services() {
  return (
    <section id="services" className="py-16 sm:py-24 bg-[#F8F5EE]/60 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-12 sm:mb-16">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#F4EEE2] border border-[#E8DED1] text-xs font-semibold text-[#75141D] mb-3">
            <Sparkles className="w-3.5 h-3.5 text-[#C98A2C]" />
            <span>Comprehensive Pilgrimage Solutions</span>
          </div>
          
          <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-bold text-[#1E1B18] tracking-tight">
            Everything You Need for a <span className="gold-gradient-text">Peaceful Yatra</span>
          </h2>
          
          <p className="mt-4 text-base sm:text-lg text-[#5A524A] leading-relaxed">
            From verified accommodations to dedicated chauffeured transport, queue guidance,
            and sacred sightseeing, we organize every detail of your Tirupati journey.
          </p>
        </div>

        {/* Services Grid (6 services) */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
          {servicesData.map((service) => (
            <ServiceCard key={service.id} service={service} />
          ))}
        </div>

      </div>
    </section>
  );
}
