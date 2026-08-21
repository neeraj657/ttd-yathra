"use client";

import React from "react";
import Link from "next/link";
import Image from "next/image";
import { motion } from "framer-motion";
import { Sparkles, ArrowRight, ShieldCheck, Star, Users, MapPin, Heart } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";

export function Hero() {
  return (
    <section className="relative overflow-hidden pt-8 pb-16 lg:pt-14 lg:pb-24">
      {/* Subtle background ambient gradients */}
      <div className="absolute top-0 right-0 -z-10 w-[600px] h-[600px] bg-gradient-to-bl from-[#C98A2C]/10 via-[#75141D]/5 to-transparent rounded-full blur-3xl" />
      <div className="absolute bottom-0 left-0 -z-10 w-[500px] h-[500px] bg-gradient-to-tr from-[#F4EEE2] via-[#E8DED1]/30 to-transparent rounded-full blur-2xl" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          
          {/* Left Column: Headline & Value Proposition */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: "easeOut" }}
            className="lg:col-span-7 space-y-6 text-left"
          >
            {/* Top pill badge */}
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.15, duration: 0.5 }}
              className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#F4EEE2] border border-[#E8DED1] text-xs font-semibold text-[#75141D]"
            >
              <Sparkles className="w-3.5 h-3.5 text-[#C98A2C]" />
              <span>Devotee-First Pilgrimage Planning in Tirupati</span>
              <span className="w-1.5 h-1.5 rounded-full bg-[#C98A2C]" />
              <span className="text-[#9E6A1C] font-normal">Tirumala Local Experts</span>
            </motion.div>

            {/* Main Headline */}
            <h1 className="font-serif text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-[#1E1B18] leading-[1.12]">
              Your Tirupati Yatra,{" "}
              <span className="relative whitespace-nowrap">
                <span className="gold-gradient-text">Thoughtfully</span>
              </span>{" "}
              Planned.
            </h1>

            {/* Supporting Text */}
            <p className="text-base sm:text-lg text-[#5A524A] leading-relaxed max-w-2xl">
              Plan a peaceful and comfortable Tirupati pilgrimage with trusted local
              assistance, verified stays, dedicated AC transportation, darshan
              guidance, and personalized support for families and senior citizens.
            </p>

            {/* Call to Actions */}
            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4 pt-2">
              <Link href="/contact" className="w-full sm:w-auto">
                <Button variant="gold" size="lg" className="w-full sm:w-auto text-base group shadow-lg">
                  <span>Plan My Yatra</span>
                  <ArrowRight className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" />
                </Button>
              </Link>
              <Link href="#packages" className="w-full sm:w-auto">
                <Button variant="secondary" size="lg" className="w-full sm:w-auto text-base text-[#75141D] font-semibold border-[#E8DED1] hover:border-[#75141D]/30">
                  Explore Packages
                </Button>
              </Link>
            </div>

            {/* Devotee Social Proof mini-strip */}
            <div className="pt-6 border-t border-[#E8DED1] grid grid-cols-3 gap-4 max-w-lg">
              <div>
                <div className="font-serif text-2xl font-bold text-[#75141D]">10+</div>
                <div className="text-xs text-[#6B635B] mt-0.5">Years Local Experience</div>
              </div>
              <div>
                <div className="font-serif text-2xl font-bold text-[#75141D]">50,000+</div>
                <div className="text-xs text-[#6B635B] mt-0.5">Happy Pilgrims Guided</div>
              </div>
              <div>
                <div className="font-serif text-2xl font-bold text-[#75141D]">4.9★</div>
                <div className="text-xs text-[#6B635B] mt-0.5">Devotee Satisfaction</div>
              </div>
            </div>
          </motion.div>

          {/* Right Column: Visual Composition with Badges */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.2, ease: "easeOut" }}
            className="lg:col-span-5 relative"
          >
            <div className="relative mx-auto max-w-md lg:max-w-none">
              
              {/* Main Image Frame with Gold Border */}
              <div className="relative rounded-3xl overflow-hidden border-2 border-[#E8DED1] shadow-2xl bg-white p-2">
                <div className="relative h-[420px] sm:h-[480px] w-full rounded-2xl overflow-hidden">
                  <Image
                    src="https://images.unsplash.com/photo-1590050752117-238cb0fb12b1?auto=format&fit=crop&w=1200&q=80"
                    alt="Lord Venkateswara Tirumala sacred temple gopuram and golden shikhara at Tirupati"
                    fill
                    priority
                    sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 600px"
                    className="object-cover hover:scale-105 transition-transform duration-700"
                  />
                  
                  {/* Subtle gradient overlay at bottom of photo */}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent" />
                  
                  {/* Overlay text caption */}
                  <div className="absolute bottom-5 left-5 right-5 text-white">
                    <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-black/40 backdrop-blur-md border border-white/20 text-[11px] font-medium text-amber-300 mb-2">
                      <Sparkles className="w-3 h-3" />
                      Ananda Nilayam &bull; Tirumala
                    </div>
                    <p className="font-serif text-lg font-semibold text-white/95 leading-tight">
                      Sacred Seven Hills of Tirumala
                    </p>
                    <p className="text-xs text-white/80 mt-1">
                      Experience the spiritual power of Lord Balaji with zero travel hassle
                    </p>
                  </div>
                </div>
              </div>

              {/* Floating Badge 1: Senior Citizen Assistance */}
              <motion.div
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.5, duration: 0.6 }}
                className="absolute -bottom-6 -left-4 sm:-left-6 bg-white/95 backdrop-blur-md border border-[#E8DED1] rounded-2xl p-3.5 shadow-xl flex items-center gap-3 max-w-[240px]"
              >
                <div className="w-10 h-10 rounded-xl bg-amber-100/80 flex items-center justify-center shrink-0">
                  <Heart className="w-5 h-5 text-[#C98A2C]" />
                </div>
                <div>
                  <div className="text-xs font-bold text-[#1E1B18]">Senior Care First</div>
                  <div className="text-[11px] text-[#6B635B] leading-tight mt-0.5">Special entry & wheelchair guidance</div>
                </div>
              </motion.div>

              {/* Floating Badge 2: Verified Local Transport */}
              <motion.div
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.6, duration: 0.6 }}
                className="absolute -top-4 -right-2 sm:-right-4 bg-white/95 backdrop-blur-md border border-[#E8DED1] rounded-2xl p-3.5 shadow-xl flex items-center gap-3"
              >
                <div className="w-10 h-10 rounded-xl bg-emerald-100/80 flex items-center justify-center shrink-0">
                  <ShieldCheck className="w-5 h-5 text-emerald-700" />
                </div>
                <div>
                  <div className="text-xs font-bold text-[#1E1B18]">100% Punctual</div>
                  <div className="text-[11px] text-emerald-700 font-medium">Chauffeur & Ghat Permit</div>
                </div>
              </motion.div>

            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
}
