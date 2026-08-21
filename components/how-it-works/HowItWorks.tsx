"use client";

import React from "react";
import { motion } from "framer-motion";
import { MessageSquarePlus, Settings2, Sparkles, CheckCircle2, ArrowRight } from "lucide-react";
import Link from "next/link";
import { Button } from "@/components/ui/button";

export function HowItWorks() {
  const steps = [
    {
      number: "01",
      title: "Share Your Plan",
      description:
        "Tell us your travel dates, group size, and any special preferences like senior citizen care or customized temple circuits.",
      icon: MessageSquarePlus,
      highlight: "Simple 2-minute enquiry",
    },
    {
      number: "02",
      title: "We Arrange Everything",
      description:
        "We coordinate sanitized hotel stays, private chauffeur transport, darshan timings, and complete local sightseeing.",
      icon: Settings2,
      highlight: "Transparent fixed quote",
    },
    {
      number: "03",
      title: "Travel Worry-Free",
      description:
        "Arrive in Tirupati and immerse yourself in devotion while your dedicated local coordinator manages every logistical detail.",
      icon: Sparkles,
      highlight: "24/7 on-ground support",
    },
  ];

  return (
    <section className="py-16 sm:py-24 bg-[#F8F5EE]/80 border-y border-[#E8DED1] relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 sm:mb-20">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#F4EEE2] border border-[#E8DED1] text-xs font-semibold text-[#75141D] mb-3">
            <Sparkles className="w-3.5 h-3.5 text-[#C98A2C]" />
            <span>Seamless Process</span>
          </div>

          <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-bold text-[#1E1B18] tracking-tight">
            Your Yatra in <span className="gold-gradient-text">3 Simple Steps</span>
          </h2>

          <p className="mt-4 text-base sm:text-lg text-[#5A524A] leading-relaxed">
            From initial planning to sacred darshan, experience how easy organizing
            a sacred pilgrimage with TTD Yatra truly is.
          </p>
        </div>

        {/* Steps Container with connecting line on desktop */}
        <div className="relative">
          {/* Connecting golden line on desktop */}
          <div className="hidden md:block absolute top-1/2 left-16 right-16 h-0.5 bg-gradient-to-r from-[#C98A2C]/20 via-[#75141D]/30 to-[#C98A2C]/20 -translate-y-8 z-0" />

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 sm:gap-10 relative z-10">
            {steps.map((step, idx) => {
              const Icon = step.icon;
              return (
                <motion.div
                  key={step.number}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-40px" }}
                  transition={{ duration: 0.5, delay: idx * 0.15 }}
                  className="bg-white rounded-3xl border border-[#E8DED1] p-8 shadow-xs hover:shadow-xl hover:border-[#C98A2C]/60 transition-all duration-300 flex flex-col justify-between"
                >
                  <div>
                    {/* Step Icon & Big Number */}
                    <div className="flex items-center justify-between mb-6">
                      <div className="w-14 h-14 rounded-2xl bg-[#F4EEE2] border border-[#E8DED1] flex items-center justify-center text-[#75141D] shadow-xs">
                        <Icon className="w-7 h-7 text-[#75141D]" />
                      </div>
                      <span className="font-serif text-3xl font-extrabold text-[#C98A2C]/40">
                        {step.number}
                      </span>
                    </div>

                    <h3 className="font-serif text-2xl font-bold text-[#1E1B18] mb-3">
                      {step.title}
                    </h3>

                    <p className="text-sm text-[#5A524A] leading-relaxed mb-6">
                      {step.description}
                    </p>
                  </div>

                  <div className="pt-4 border-t border-[#F4EEE2] flex items-center gap-2 text-xs font-semibold text-[#75141D]">
                    <CheckCircle2 className="w-4 h-4 text-[#C98A2C]" />
                    <span>{step.highlight}</span>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>

        {/* Action button */}
        <div className="mt-14 text-center">
          <Link href="/contact">
            <Button variant="gold" size="lg" className="shadow-lg">
              <span>Start Step 1: Tell Us Your Plan</span>
              <ArrowRight className="w-4 h-4 ml-2" />
            </Button>
          </Link>
        </div>

      </div>
    </section>
  );
}
