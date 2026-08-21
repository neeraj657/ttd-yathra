"use client";

import React from "react";
import { motion } from "framer-motion";
import { MapPin, Compass, ShieldCheck, Heart, Sparkles, CheckCircle2 } from "lucide-react";
import Link from "next/link";
import { Button } from "@/components/ui/button";

export function WhyChooseUs() {
  const benefits = [
    {
      index: "01",
      title: "Local Expertise & Authentic Guidance",
      desc: "Based directly in Tirupati, our team has over a decade of real on-ground familiarity with temple protocols, token releases, ghat road timings, and sacred traditions.",
      icon: MapPin,
    },
    {
      index: "02",
      title: "Seamless End-to-End Coordination",
      desc: "No coordinating between separate cab operators, hotels, and guides. Your dedicated Yatra manager manages your doorstep-to-darshan journey smoothly.",
      icon: Compass,
    },
    {
      index: "03",
      title: "100% Transparent & Honest Pricing",
      desc: "Every package comes with a detailed breakdown of hotel stays, vehicle kms, tolls, and driver allowances. Zero hidden charges or surprise costs.",
      icon: ShieldCheck,
    },
    {
      index: "04",
      title: "Devoted Care for Families & Seniors",
      desc: "From wheelchair availability and elevator-accessible rooms to unhurried schedules and child-friendly meal stops, we treat your elders like our own family.",
      icon: Heart,
    },
  ];

  return (
    <section id="why-choose-us" className="py-16 sm:py-24 bg-[#FAF7F0] border-y border-[#E8DED1] relative overflow-hidden">
      
      {/* Devotional watermark background */}
      <div className="absolute top-1/2 left-0 -translate-y-1/2 -translate-x-1/3 w-96 h-96 bg-[#C98A2C]/5 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          
          {/* Left Column: Editorial Headline & Trust Manifesto */}
          <div className="lg:col-span-5 space-y-6 lg:sticky lg:top-28">
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#F4EEE2] border border-[#E8DED1] text-xs font-semibold text-[#75141D]">
              <Sparkles className="w-3.5 h-3.5 text-[#C98A2C]" />
              <span>The TTD Yatra Promise</span>
            </div>

            <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-bold text-[#1E1B18] tracking-tight leading-[1.18]">
              Why Devotees Choose <span className="gold-gradient-text">TTD Yatra</span>
            </h2>

            <p className="text-base text-[#5A524A] leading-relaxed">
              A pilgrimage to Tirumala is a sacred life event. We believe your focus
              should remain entirely on prayer and devotion, while we handle every
              logistical detail with respect, precision, and heartfelt care.
            </p>

            <div className="pt-4 space-y-3">
              <div className="flex items-center gap-2.5 text-sm font-semibold text-[#1E1B18]">
                <CheckCircle2 className="w-4 h-4 text-[#C98A2C]" />
                <span>Over 50,000+ happy devotees guided safely</span>
              </div>
              <div className="flex items-center gap-2.5 text-sm font-semibold text-[#1E1B18]">
                <CheckCircle2 className="w-4 h-4 text-[#C98A2C]" />
                <span>24/7 on-ground assistance helpline in Tirupati</span>
              </div>
              <div className="flex items-center gap-2.5 text-sm font-semibold text-[#1E1B18]">
                <CheckCircle2 className="w-4 h-4 text-[#C98A2C]" />
                <span>Verified hygienic pure-veg meal recommendations</span>
              </div>
            </div>

            <div className="pt-4">
              <Link href="/about">
                <Button variant="outline" size="lg" className="border-[#75141D] text-[#75141D] hover:bg-[#75141D] hover:text-white">
                  Read Our Devotee Story
                </Button>
              </Link>
            </div>
          </div>

          {/* Right Column: Stacked Benefit Cards with 01-04 Indices */}
          <div className="lg:col-span-7 space-y-6">
            {benefits.map((item, idx) => {
              const Icon = item.icon;
              return (
                <motion.div
                  key={item.index}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-50px" }}
                  transition={{ duration: 0.5, delay: idx * 0.1 }}
                  className="group bg-white rounded-2xl border border-[#E8DED1] p-6 sm:p-8 shadow-xs hover:shadow-lg hover:border-[#C98A2C] transition-all duration-300"
                >
                  <div className="flex items-start gap-5">
                    {/* Index Number */}
                    <div className="flex flex-col items-center">
                      <span className="font-serif text-3xl sm:text-4xl font-extrabold text-[#C98A2C]/60 group-hover:text-[#75141D] transition-colors">
                        {item.index}
                      </span>
                      <div className="w-8 h-8 rounded-lg bg-[#F4EEE2] flex items-center justify-center text-[#75141D] mt-2 group-hover:bg-[#75141D] group-hover:text-white transition-colors">
                        <Icon className="w-4 h-4" />
                      </div>
                    </div>

                    {/* Content */}
                    <div className="flex-1">
                      <h3 className="font-serif text-xl font-bold text-[#1E1B18] group-hover:text-[#75141D] transition-colors mb-2">
                        {item.title}
                      </h3>
                      <p className="text-sm text-[#5A524A] leading-relaxed">
                        {item.desc}
                      </p>
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </div>

        </div>
      </div>
    </section>
  );
}
