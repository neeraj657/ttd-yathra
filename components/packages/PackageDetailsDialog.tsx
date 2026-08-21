"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { PackageItem } from "@/lib/data/packages";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Clock, CheckCircle2, XCircle, Sparkles, MapPin, Calendar, Users, ArrowRight } from "lucide-react";

interface PackageDetailsDialogProps {
  pkg: PackageItem;
  isOpen: boolean;
  onClose: () => void;
}

export function PackageDetailsDialog({
  pkg,
  isOpen,
  onClose,
}: PackageDetailsDialogProps) {
  const [activeTab, setActiveTab] = useState<"itinerary" | "inclusions" | "overview">("itinerary");

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="max-w-3xl p-0 overflow-hidden bg-[#FDFBF7] border border-[#E8DED1]">
        
        {/* Header Hero Banner */}
        <div className="relative h-56 sm:h-64 w-full overflow-hidden bg-[#1E1B18]">
          <Image
            src={pkg.heroImage}
            alt={pkg.title}
            fill
            className="object-cover opacity-80"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/40 to-transparent" />
          
          <div className="absolute bottom-4 left-6 right-6 text-white">
            <div className="flex items-center gap-2 mb-2">
              <Badge variant="goldFilled" className="text-xs">
                {pkg.duration} &bull; {pkg.nights}
              </Badge>
              {pkg.isPopular && (
                <Badge variant="default" className="bg-[#75141D] text-white">
                  Most Popular
                </Badge>
              )}
            </div>
            <DialogTitle className="font-serif text-2xl sm:text-3xl font-bold text-white mb-1">
              {pkg.title}
            </DialogTitle>
            <p className="text-xs sm:text-sm text-white/80 line-clamp-1">
              {pkg.tagline}
            </p>
          </div>
        </div>

        {/* Navigation Tabs */}
        <div className="flex items-center border-b border-[#E8DED1] bg-white px-6">
          <button
            type="button"
            onClick={() => setActiveTab("itinerary")}
            className={`py-3 px-4 text-sm font-semibold border-b-2 transition-colors ${
              activeTab === "itinerary"
                ? "border-[#75141D] text-[#75141D]"
                : "border-transparent text-[#6B635B] hover:text-[#1E1B18]"
            }`}
          >
            Day-by-Day Itinerary
          </button>
          <button
            type="button"
            onClick={() => setActiveTab("inclusions")}
            className={`py-3 px-4 text-sm font-semibold border-b-2 transition-colors ${
              activeTab === "inclusions"
                ? "border-[#75141D] text-[#75141D]"
                : "border-transparent text-[#6B635B] hover:text-[#1E1B18]"
            }`}
          >
            Inclusions & Exclusions
          </button>
          <button
            type="button"
            onClick={() => setActiveTab("overview")}
            className={`py-3 px-4 text-sm font-semibold border-b-2 transition-colors ${
              activeTab === "overview"
                ? "border-[#75141D] text-[#75141D]"
                : "border-transparent text-[#6B635B] hover:text-[#1E1B18]"
            }`}
          >
            Highlights & Suitability
          </button>
        </div>

        {/* Content Body */}
        <div className="p-6 max-h-[50vh] overflow-y-auto space-y-6">
          
          {/* Tab 1: Itinerary */}
          {activeTab === "itinerary" && (
            <div className="space-y-6">
              {pkg.itinerary.map((day) => (
                <div key={day.day} className="relative pl-6 border-l-2 border-[#C98A2C]/40 space-y-2">
                  <div className="absolute -left-[9px] top-0 w-4 h-4 rounded-full bg-[#75141D] border-2 border-white" />
                  <div className="flex items-center gap-2">
                    <span className="text-xs font-bold uppercase tracking-wider text-[#9E6A1C] bg-[#F4EEE2] px-2 py-0.5 rounded">
                      Day 0{day.day}
                    </span>
                    <h4 className="font-serif text-base font-bold text-[#1E1B18]">
                      {day.title}
                    </h4>
                  </div>
                  <ul className="space-y-1.5 pt-1">
                    {day.activities.map((act, i) => (
                      <li key={i} className="text-xs text-[#5A524A] flex items-start gap-2">
                        <span className="text-[#C98A2C] font-bold">&bull;</span>
                        <span>{act}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          )}

          {/* Tab 2: Inclusions & Exclusions */}
          {activeTab === "inclusions" && (
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              {/* Inclusions */}
              <div className="bg-white p-4 rounded-xl border border-emerald-100">
                <h4 className="text-xs font-bold uppercase tracking-wider text-emerald-800 flex items-center gap-1.5 mb-3">
                  <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                  What is Included
                </h4>
                <ul className="space-y-2 text-xs text-[#4A3B32]">
                  {pkg.inclusions.map((item, idx) => (
                    <li key={idx} className="flex items-start gap-2">
                      <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 shrink-0 mt-0.5" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Exclusions */}
              <div className="bg-white p-4 rounded-xl border border-rose-100">
                <h4 className="text-xs font-bold uppercase tracking-wider text-rose-800 flex items-center gap-1.5 mb-3">
                  <XCircle className="w-4 h-4 text-rose-600" />
                  What is Not Included
                </h4>
                <ul className="space-y-2 text-xs text-[#4A3B32]">
                  {pkg.exclusions.map((item, idx) => (
                    <li key={idx} className="flex items-start gap-2">
                      <XCircle className="w-3.5 h-3.5 text-rose-500 shrink-0 mt-0.5" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          )}

          {/* Tab 3: Overview & Suitability */}
          {activeTab === "overview" && (
            <div className="space-y-4">
              <p className="text-sm text-[#4A3B32] leading-relaxed">
                {pkg.description}
              </p>
              <div className="p-4 rounded-xl bg-[#FAF7F0] border border-[#E8DED1]">
                <h4 className="text-xs font-bold text-[#75141D] uppercase tracking-wide mb-1">
                  Ideal For:
                </h4>
                <p className="text-xs text-[#5A524A]">{pkg.idealFor}</p>
              </div>

              <div className="space-y-2">
                <h4 className="text-xs font-bold text-[#1E1B18] uppercase tracking-wide">
                  Key Highlights:
                </h4>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                  {pkg.highlights.map((highlight, idx) => (
                    <div key={idx} className="flex items-center gap-2 p-2 rounded-lg bg-white border border-[#E8DED1] text-xs text-[#4A3B32]">
                      <Sparkles className="w-3.5 h-3.5 text-[#C98A2C] shrink-0" />
                      <span>{highlight}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

        </div>

        {/* Modal Footer / Direct Booking Action */}
        <div className="p-6 border-t border-[#E8DED1] bg-white flex flex-col sm:flex-row items-center justify-between gap-4">
          <div>
            <span className="text-xs text-[#6B635B]">Starting Price</span>
            <div className="flex items-baseline gap-1">
              <span className="font-serif text-2xl font-bold text-[#75141D]">{pkg.startingPrice}</span>
              <span className="text-xs text-[#6B635B]">/ person onwards</span>
            </div>
          </div>

          <div className="flex gap-3 w-full sm:w-auto">
            <Link
              href={`/contact?package=${encodeURIComponent(pkg.title)}`}
              onClick={onClose}
              className="w-full sm:w-auto"
            >
              <Button variant="gold" size="lg" className="w-full justify-center">
                Book This Package
                <ArrowRight className="w-4 h-4 ml-2" />
              </Button>
            </Link>
          </div>
        </div>

      </DialogContent>
    </Dialog>
  );
}
