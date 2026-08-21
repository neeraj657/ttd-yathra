"use client";

import React from "react";
import Link from "next/link";
import { X, Phone, MessageCircle, MapPin, Sparkles } from "lucide-react";
import { siteConfig } from "@/lib/data/navigation";
import { Button } from "@/components/ui/button";

interface MobileMenuProps {
  isOpen: boolean;
  onClose: () => void;
}

export function MobileMenu({ isOpen, onClose }: MobileMenuProps) {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 lg:hidden">
      {/* Backdrop */}
      <div
        className="fixed inset-0 bg-black/60 backdrop-blur-xs transition-opacity"
        onClick={onClose}
      />

      {/* Slide-over menu */}
      <div className="fixed inset-y-0 right-0 w-full max-w-sm bg-[#FDFBF7] shadow-2xl flex flex-col justify-between border-l border-[#E8DED1] z-50 animate-in slide-in-from-right duration-300">
        <div>
          {/* Header */}
          <div className="flex items-center justify-between px-6 py-5 border-b border-[#E8DED1]">
            <Link href="/" onClick={onClose} className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-lg bg-[#75141D] flex items-center justify-center text-white shadow-xs">
                <Sparkles className="w-4 h-4 text-[#E5A93B]" />
              </div>
              <div className="flex flex-col">
                <span className="font-serif text-lg font-bold text-[#75141D] tracking-tight">
                  TTD Yatra
                </span>
                <span className="text-[10px] tracking-widest text-[#9E6A1C] uppercase font-medium">
                  Pilgrimage & Travel
                </span>
              </div>
            </Link>
            <button
              type="button"
              onClick={onClose}
              className="p-2 rounded-lg text-[#6B635B] hover:bg-[#F4EEE2] hover:text-[#1E1B18] transition-colors"
              aria-label="Close menu"
            >
              <X className="w-6 h-6" />
            </button>
          </div>

          {/* Navigation Links */}
          <nav className="px-6 py-6 space-y-1">
            {siteConfig.navLinks.map((item) => (
              <Link
                key={item.label}
                href={item.href}
                onClick={onClose}
                className="block px-4 py-3 text-base font-medium text-[#1E1B18] rounded-xl hover:bg-[#F4EEE2] hover:text-[#75141D] transition-colors"
              >
                {item.label}
              </Link>
            ))}
          </nav>
        </div>

        {/* Bottom Actions & Contacts */}
        <div className="p-6 border-t border-[#E8DED1] bg-[#FAF7F0] space-y-4">
          <Link href="/contact" onClick={onClose} className="block w-full">
            <Button variant="gold" size="lg" className="w-full justify-center text-base">
              Plan My Yatra
            </Button>
          </Link>

          <div className="pt-2 flex flex-col gap-2.5 text-xs text-[#6B635B]">
            <a
              href={`tel:${siteConfig.phone}`}
              className="flex items-center gap-2.5 px-3 py-2 rounded-lg bg-white border border-[#E8DED1] text-[#1E1B18] hover:text-[#75141D] transition-colors"
            >
              <Phone className="w-4 h-4 text-[#C98A2C]" />
              <span className="font-semibold">{siteConfig.phone}</span>
              <span className="ml-auto text-[10px] text-green-700 font-medium">24/7 Helpline</span>
            </a>
            <a
              href={`https://wa.me/${siteConfig.whatsappPhone.replace(/[^0-9]/g, "")}?text=Namaste,%20I%20want%20to%20plan%20a%20Tirupati%20Yatra.`}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2.5 px-3 py-2 rounded-lg bg-emerald-50 border border-emerald-200 text-emerald-900 hover:bg-emerald-100 transition-colors"
            >
              <MessageCircle className="w-4 h-4 text-emerald-600" />
              <span className="font-semibold">WhatsApp Coordinator</span>
            </a>
            <div className="flex items-start gap-2 px-1 pt-1 text-[11px] text-[#8C847B]">
              <MapPin className="w-3.5 h-3.5 text-[#C98A2C] shrink-0 mt-0.5" />
              <span>Alipiri Bypass Road, Tirupati</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
