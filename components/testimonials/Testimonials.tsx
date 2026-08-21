"use client";

import React, { useState } from "react";
import { testimonialsData } from "@/lib/data/testimonials";
import { Star, Quote, ChevronLeft, ChevronRight, Sparkles, CheckCircle2 } from "lucide-react";
import { Badge } from "@/components/ui/badge";

export function Testimonials() {
  const [currentIndex, setCurrentIndex] = useState(0);

  const prev = () => {
    setCurrentIndex((prev) => (prev === 0 ? testimonialsData.length - 1 : prev - 1));
  };

  const next = () => {
    setCurrentIndex((prev) => (prev === testimonialsData.length - 1 ? 0 : prev + 1));
  };

  return (
    <section className="py-16 sm:py-24 bg-white relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-14 sm:mb-18">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#F4EEE2] border border-[#E8DED1] text-xs font-semibold text-[#75141D] mb-3">
            <Sparkles className="w-3.5 h-3.5 text-[#C98A2C]" />
            <span>Devotee Experiences</span>
          </div>

          <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-bold text-[#1E1B18] tracking-tight">
            Stories of Grace & <span className="gold-gradient-text">Devotion</span>
          </h2>

          <p className="mt-4 text-base sm:text-lg text-[#5A524A] leading-relaxed">
            Read heartfelt experiences from families and devotees who trusted TTD Yatra
            for their sacred pilgrimage to Lord Venkateswara.
          </p>
        </div>

        {/* Testimonials Grid for larger screens */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {testimonialsData.map((item) => (
            <div
              key={item.id}
              className="bg-[#FDFBF7] rounded-3xl border border-[#E8DED1] p-8 shadow-xs hover:shadow-xl hover:border-[#C98A2C]/50 transition-all duration-300 flex flex-col justify-between"
            >
              <div>
                {/* Header: Stars & Quote Icon */}
                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center gap-1">
                    {[...Array(item.rating)].map((_, i) => (
                      <Star
                        key={i}
                        className="w-4 h-4 fill-amber-400 text-amber-400"
                      />
                    ))}
                  </div>
                  <Quote className="w-8 h-8 text-[#C98A2C]/20" />
                </div>

                {/* Quote Text */}
                <p className="font-serif text-base sm:text-lg text-[#2A2421] italic leading-relaxed mb-6">
                  &ldquo;{item.quote}&rdquo;
                </p>
              </div>

              {/* Author Info */}
              <div className="pt-4 border-t border-[#E8DED1] flex items-center justify-between">
                <div className="flex items-center gap-3.5">
                  <div className="w-11 h-11 rounded-full bg-[#75141D] text-white font-serif font-bold text-sm flex items-center justify-center shadow-xs">
                    {item.avatarText}
                  </div>
                  <div>
                    <h4 className="font-serif text-base font-bold text-[#1E1B18]">
                      {item.name}
                    </h4>
                    <p className="text-xs text-[#6B635B]">
                      {item.location} &bull; <span className="text-[#9E6A1C] font-medium">{item.travellerType}</span>
                    </p>
                  </div>
                </div>

                <Badge variant="secondary" className="hidden sm:inline-flex text-[11px]">
                  {item.packageTaken}
                </Badge>
              </div>
            </div>
          ))}
        </div>

        {/* Trust verification banner */}
        <div className="mt-12 text-center flex flex-wrap items-center justify-center gap-6 text-xs text-[#6B635B]">
          <span className="flex items-center gap-1.5 font-medium text-[#1E1B18]">
            <CheckCircle2 className="w-4 h-4 text-emerald-600" />
            100% Genuine Devotee Reviews
          </span>
          <span>&bull;</span>
          <span>Google Review Rating: 4.9/5 (850+ ratings)</span>
          <span>&bull;</span>
          <span>TripAdvisor Certificate of Excellence</span>
        </div>

      </div>
    </section>
  );
}
