"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { PackageItem } from "@/lib/data/packages";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { PackageDetailsDialog } from "./PackageDetailsDialog";
import { Clock, CheckCircle2, Sparkles, ArrowRight, ShieldCheck } from "lucide-react";

interface PackageCardProps {
  pkg: PackageItem;
}

export function PackageCard({ pkg }: PackageCardProps) {
  const [dialogOpen, setDialogOpen] = useState(false);

  return (
    <>
      <div
        className={`group relative rounded-3xl overflow-hidden bg-white border transition-all duration-300 flex flex-col justify-between ${
          pkg.isPopular
            ? "border-[#C98A2C] shadow-xl ring-2 ring-[#C98A2C]/30 lg:-translate-y-2"
            : "border-[#E8DED1] shadow-sm hover:shadow-xl hover:border-[#C98A2C]/50 hover:-translate-y-1"
        }`}
      >
        {/* Popular Ribbon */}
        {pkg.isPopular && (
          <div className="absolute top-4 right-4 z-20">
            <Badge variant="goldFilled" className="shadow-md px-3 py-1 text-xs font-bold tracking-wide">
              ⭐ Most Popular Choice
            </Badge>
          </div>
        )}

        <div>
          {/* Card Image Banner */}
          <div className="relative h-56 w-full overflow-hidden bg-[#1E1B18]">
            <Image
              src={pkg.heroImage}
              alt={pkg.title}
              fill
              sizes="(max-width: 768px) 100vw, (max-width: 1200px) 33vw, 400px"
              className="object-cover group-hover:scale-105 transition-transform duration-500 opacity-90"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
            
            <div className="absolute bottom-4 left-5 right-5 flex items-center justify-between text-white">
              <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-black/50 backdrop-blur-md border border-white/20 text-xs font-semibold">
                <Clock className="w-3.5 h-3.5 text-[#E5A93B]" />
                <span>{pkg.duration} &bull; {pkg.nights}</span>
              </div>
              <span className="text-xs font-medium text-amber-200">
                All-Inclusive Ground
              </span>
            </div>
          </div>

          {/* Card Body */}
          <div className="p-6 sm:p-7">
            <h3 className="font-serif text-2xl font-bold text-[#1E1B18] group-hover:text-[#75141D] transition-colors mb-2">
              {pkg.title}
            </h3>

            <p className="text-sm text-[#5A524A] leading-relaxed mb-5 line-clamp-2">
              {pkg.description}
            </p>

            {/* Key Inclusions */}
            <div className="space-y-2 mb-6 pt-4 border-t border-[#F4EEE2]">
              <div className="text-xs font-bold uppercase tracking-wider text-[#9E6A1C] mb-2 flex items-center gap-1.5">
                <Sparkles className="w-3.5 h-3.5 text-[#C98A2C]" />
                Package Highlights
              </div>
              {pkg.inclusions.slice(0, 4).map((inc, idx) => (
                <div key={idx} className="flex items-start gap-2 text-xs text-[#5A524A]">
                  <CheckCircle2 className="w-3.5 h-3.5 text-[#C98A2C] shrink-0 mt-0.5" />
                  <span className="line-clamp-1">{inc}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Pricing & CTA Footer */}
        <div className="p-6 sm:p-7 pt-0 border-t border-[#E8DED1]/60 mt-auto bg-[#FAF7F0]/40">
          <div className="flex items-baseline justify-between pt-4 mb-4">
            <div>
              <span className="text-[11px] text-[#6B635B] uppercase tracking-wider block">Starting From</span>
              <div className="flex items-baseline gap-1">
                <span className="font-serif text-2xl font-bold text-[#75141D]">{pkg.startingPrice}</span>
                <span className="text-xs text-[#6B635B]">/ person</span>
              </div>
            </div>

            <div className="text-right">
              <span className="text-[11px] text-emerald-700 font-semibold flex items-center gap-1 justify-end">
                <ShieldCheck className="w-3.5 h-3.5" />
                Verified Stay & Car
              </span>
              <span className="text-[10px] text-[#8C847B]">Customizable</span>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-2.5">
            <Button
              type="button"
              variant="outline"
              size="default"
              onClick={() => setDialogOpen(true)}
              className="w-full text-xs font-semibold border-[#C98A2C]/60 text-[#75141D] hover:bg-[#F4EEE2]"
            >
              View Itinerary
            </Button>
            <Link href={`/contact?package=${encodeURIComponent(pkg.title)}`} className="w-full">
              <Button
                variant={pkg.isPopular ? "gold" : "default"}
                size="default"
                className="w-full text-xs font-semibold"
              >
                Book Now
              </Button>
            </Link>
          </div>
        </div>
      </div>

      {/* Package Detail Modal */}
      <PackageDetailsDialog
        pkg={pkg}
        isOpen={dialogOpen}
        onClose={() => setDialogOpen(false)}
      />
    </>
  );
}
