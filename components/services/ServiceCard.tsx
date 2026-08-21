"use client";

import React, { useState } from "react";
import { Hotel, Car, Sparkles, Calendar, MapPin, ShieldCheck, ArrowRight, CheckCircle2 } from "lucide-react";
import { ServiceItem } from "@/lib/data/services";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from "@/components/ui/dialog";
import Link from "next/link";

interface ServiceCardProps {
  service: ServiceItem;
}

const iconMap = {
  Hotel: Hotel,
  Car: Car,
  Sparkles: Sparkles,
  Calendar: Calendar,
  MapPin: MapPin,
  ShieldCheck: ShieldCheck,
};

export function ServiceCard({ service }: ServiceCardProps) {
  const [modalOpen, setModalOpen] = useState(false);
  const IconComponent = iconMap[service.iconName] || Sparkles;

  return (
    <>
      <div className="group relative bg-white rounded-2xl border border-[#E8DED1] p-6 sm:p-7 shadow-xs hover:shadow-xl hover:border-[#C98A2C]/50 transition-all duration-300 flex flex-col justify-between hover:-translate-y-1">
        
        {/* Card Header & Index */}
        <div>
          <div className="flex items-center justify-between mb-5">
            <div className="w-12 h-12 rounded-xl bg-[#F4EEE2] border border-[#E8DED1] flex items-center justify-center text-[#75141D] group-hover:bg-[#75141D] group-hover:text-white transition-all duration-300 group-hover:scale-105 shadow-xs">
              <IconComponent className="w-6 h-6 transition-transform duration-300 group-hover:rotate-6" />
            </div>
            <span className="font-serif text-2xl font-bold text-[#E8DED1] group-hover:text-[#C98A2C] transition-colors">
              {service.number}
            </span>
          </div>

          <h3 className="font-serif text-xl font-bold text-[#1E1B18] group-hover:text-[#75141D] transition-colors mb-2.5">
            {service.title}
          </h3>

          <p className="text-sm text-[#5A524A] leading-relaxed mb-5">
            {service.shortDesc}
          </p>

          {/* Feature highlights */}
          <ul className="space-y-2 mb-6 border-t border-[#F4EEE2] pt-4">
            {service.features.slice(0, 3).map((feature, idx) => (
              <li key={idx} className="flex items-start gap-2 text-xs text-[#6B635B]">
                <CheckCircle2 className="w-3.5 h-3.5 text-[#C98A2C] shrink-0 mt-0.5" />
                <span>{feature}</span>
              </li>
            ))}
          </ul>
        </div>

        {/* CTA Button */}
        <div className="pt-2 border-t border-[#E8DED1]/60 flex items-center justify-between">
          <button
            type="button"
            onClick={() => setModalOpen(true)}
            className="inline-flex items-center text-sm font-semibold text-[#75141D] group-hover:text-[#9E6A1C] transition-colors"
          >
            <span>{service.ctaText}</span>
            <ArrowRight className="w-4 h-4 ml-1.5 group-hover:translate-x-1 transition-transform" />
          </button>
          <span className="text-[11px] text-[#9E6A1C] font-medium opacity-0 group-hover:opacity-100 transition-opacity">
            Learn More
          </span>
        </div>
      </div>

      {/* Service Details Modal */}
      <Dialog open={modalOpen} onOpenChange={setModalOpen}>
        <DialogContent className="max-w-xl">
          <DialogHeader>
            <div className="flex items-center gap-3 mb-2">
              <div className="w-10 h-10 rounded-xl bg-[#75141D] text-white flex items-center justify-center">
                <IconComponent className="w-5 h-5 text-amber-300" />
              </div>
              <div>
                <span className="text-xs font-semibold text-[#9E6A1C] uppercase tracking-wider">
                  Service {service.number}
                </span>
                <DialogTitle className="text-2xl font-bold">{service.title}</DialogTitle>
              </div>
            </div>
            <DialogDescription className="text-base text-[#4A3B32] pt-2">
              {service.fullDesc}
            </DialogDescription>
          </DialogHeader>

          <div className="py-4">
            <h4 className="text-xs font-bold uppercase tracking-wider text-[#75141D] mb-3">
              Included in this Service:
            </h4>
            <div className="grid grid-cols-1 gap-2.5">
              {service.features.map((feature, idx) => (
                <div key={idx} className="flex items-start gap-2.5 p-2.5 rounded-lg bg-[#FAF7F0] border border-[#E8DED1]/80 text-xs text-[#1E1B18]">
                  <CheckCircle2 className="w-4 h-4 text-[#C98A2C] shrink-0 mt-0.5" />
                  <span className="font-medium">{feature}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="pt-4 border-t border-[#E8DED1] flex flex-col sm:flex-row gap-3 items-center justify-between">
            <span className="text-xs text-[#6B635B]">
              Customizable with all Tirupati packages
            </span>
            <div className="flex gap-2 w-full sm:w-auto">
              <Link href="/contact" onClick={() => setModalOpen(false)} className="w-full sm:w-auto">
                <Button variant="gold" size="default" className="w-full">
                  Book This Service
                </Button>
              </Link>
            </div>
          </div>
        </DialogContent>
      </Dialog>
    </>
  );
}
