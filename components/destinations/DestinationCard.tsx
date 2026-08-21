"use client";

import React, { useState } from "react";
import Image from "next/image";
import { DestinationItem } from "@/lib/data/destinations";
import { MapPin, Clock, Sparkles, ArrowUpRight, Compass } from "lucide-react";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import Link from "next/link";

interface DestinationCardProps {
  destination: DestinationItem;
}

export function DestinationCard({ destination }: DestinationCardProps) {
  const [open, setOpen] = useState(false);

  return (
    <>
      <div
        onClick={() => setOpen(true)}
        className="group relative rounded-3xl overflow-hidden bg-white border border-[#E8DED1] shadow-xs hover:shadow-xl hover:border-[#C98A2C]/60 transition-all duration-300 cursor-pointer flex flex-col justify-between"
      >
        {/* Destination Image Banner */}
        <div className="relative h-60 w-full overflow-hidden bg-[#1E1B18]">
          <Image
            src={destination.image}
            alt={destination.name}
            fill
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 33vw, 400px"
            className="object-cover group-hover:scale-108 transition-transform duration-700 opacity-90"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/25 to-transparent" />
          
          <div className="absolute top-4 left-4">
            <span className="px-3 py-1 rounded-full bg-black/50 backdrop-blur-md border border-white/20 text-xs font-semibold text-amber-300">
              {destination.category}
            </span>
          </div>

          <div className="absolute bottom-4 left-4 right-4 text-white">
            <div className="flex items-center gap-1.5 text-xs text-white/80 mb-1">
              <MapPin className="w-3.5 h-3.5 text-[#E5A93B]" />
              <span>{destination.distance}</span>
            </div>
            <h3 className="font-serif text-xl font-bold text-white leading-tight group-hover:text-amber-200 transition-colors">
              {destination.name}
            </h3>
          </div>
        </div>

        {/* Card Content & Quick Sights */}
        <div className="p-6 flex-1 flex flex-col justify-between">
          <div>
            <p className="text-xs font-semibold text-[#9E6A1C] mb-1.5 line-clamp-1">
              {destination.tagline}
            </p>
            <p className="text-sm text-[#5A524A] leading-relaxed line-clamp-2 mb-4">
              {destination.description}
            </p>
          </div>

          <div className="pt-3 border-t border-[#E8DED1]/70 flex items-center justify-between">
            <span className="text-xs font-medium text-[#75141D] group-hover:text-[#9E6A1C] transition-colors flex items-center gap-1">
              Explore Holy Sights
              <ArrowUpRight className="w-4 h-4 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
            </span>
            <span className="text-[11px] text-[#6B635B]">
              {destination.timings.split("(")[0]}
            </span>
          </div>
        </div>
      </div>

      {/* Destination Detailed Dialog */}
      <Dialog open={open} onOpenChange={setOpen}>
        <DialogContent className="max-w-2xl p-0 overflow-hidden bg-white border border-[#E8DED1]">
          <div className="relative h-64 w-full bg-[#1E1B18]">
            <Image
              src={destination.image}
              alt={destination.name}
              fill
              className="object-cover opacity-85"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent" />
            <div className="absolute bottom-5 left-6 right-6 text-white">
              <span className="text-xs font-semibold text-amber-300 uppercase tracking-wide">
                {destination.category} &bull; {destination.distance}
              </span>
              <DialogTitle className="font-serif text-2xl sm:text-3xl font-bold text-white mt-1">
                {destination.name}
              </DialogTitle>
            </div>
          </div>

          <div className="p-6 space-y-4 max-h-[45vh] overflow-y-auto">
            <p className="text-sm text-[#4A3B32] leading-relaxed">
              {destination.description}
            </p>

            <div className="p-4 rounded-xl bg-[#FAF7F0] border border-[#E8DED1] space-y-2">
              <div className="flex items-center gap-2 text-xs font-bold text-[#75141D] uppercase tracking-wide">
                <Sparkles className="w-4 h-4 text-[#C98A2C]" />
                Spiritual & Scriptural Significance
              </div>
              <p className="text-xs text-[#5A524A] leading-relaxed">
                {destination.significance}
              </p>
            </div>

            <div className="flex items-center gap-2 text-xs text-[#6B635B]">
              <Clock className="w-4 h-4 text-[#C98A2C]" />
              <span>Temple Timings: {destination.timings}</span>
            </div>
          </div>

          <div className="p-6 border-t border-[#E8DED1] bg-[#FAF7F0]/60 flex items-center justify-between">
            <span className="text-xs text-[#6B635B]">
              Included in our 3-Day and 4-Day packages
            </span>
            <Link href="/contact" onClick={() => setOpen(false)}>
              <Button variant="gold" size="sm">
                Add to My Itinerary
              </Button>
            </Link>
          </div>
        </DialogContent>
      </Dialog>
    </>
  );
}
