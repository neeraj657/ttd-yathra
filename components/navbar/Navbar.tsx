"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Phone, MessageCircle, Menu, Sparkles, MapPin, Calendar } from "lucide-react";
import { siteConfig } from "@/lib/data/navigation";
import { Button } from "@/components/ui/button";
import { MobileMenu } from "./MobileMenu";
import { cn } from "@/lib/utils";

export function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 20) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll();

    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header
      className={cn(
        "sticky top-0 z-40 w-full transition-all duration-300",
        isScrolled
          ? "bg-white/95 backdrop-blur-md shadow-sm border-b border-[#E8DED1]"
          : "bg-gradient-to-b from-[#FDFBF7]/90 via-[#FDFBF7]/70 to-transparent backdrop-blur-xs"
      )}
    >
      {/* Top micro-bar */}
      <div className="hidden lg:block border-b border-[#E8DED1]/60 bg-[#75141D] text-white py-1.5 px-6 text-xs">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-6">
            <span className="flex items-center gap-1.5 text-amber-200/90 font-medium">
              <Sparkles className="w-3.5 h-3.5 text-[#E5A93B]" />
              Dedicated Tirupati & Tirumala Yatra Assistance
            </span>
            <span className="flex items-center gap-1.5 text-white/80">
              <MapPin className="w-3.5 h-3.5 text-[#E5A93B]" />
              Local Office: Alipiri, Tirupati
            </span>
          </div>

          <div className="flex items-center gap-5">
            <a
              href={`tel:${siteConfig.phone}`}
              className="flex items-center gap-1.5 text-white/90 hover:text-amber-300 transition-colors"
            >
              <Phone className="w-3 h-3 text-[#E5A93B]" />
              <span>Helpline: {siteConfig.phone}</span>
            </a>
            <span className="text-white/40">|</span>
            <a
              href={`https://wa.me/${siteConfig.whatsappPhone.replace(/[^0-9]/g, "")}?text=Namaste,%20I%20would%20like%20to%20plan%20a%20Tirupati%20Yatra.`}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-1.5 text-amber-300 hover:text-white transition-colors font-medium"
            >
              <MessageCircle className="w-3.5 h-3.5 text-emerald-400" />
              <span>WhatsApp Support</span>
            </a>
          </div>
        </div>
      </div>

      {/* Main Navbar */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-18 lg:h-20">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-3 group">
            <div className="w-10 h-10 rounded-xl bg-[#75141D] flex items-center justify-center text-white shadow-md shadow-[#75141D]/20 group-hover:scale-105 transition-transform duration-200">
              <Sparkles className="w-5 h-5 text-[#E5A93B]" />
            </div>
            <div className="flex flex-col">
              <span className="font-serif text-xl sm:text-2xl font-bold text-[#75141D] tracking-tight group-hover:text-[#8D1924] transition-colors">
                TTD Yatra
              </span>
              <span className="text-[10px] tracking-widest text-[#9E6A1C] uppercase font-semibold -mt-1">
                Pilgrimage & Travel
              </span>
            </div>
          </Link>

          {/* Desktop Navigation Links */}
          <nav className="hidden lg:flex items-center space-x-1 xl:space-x-2">
            {siteConfig.navLinks.map((link) => {
              const isActive = pathname === link.href;
              return (
                <Link
                  key={link.label}
                  href={link.href}
                  className={cn(
                    "px-3.5 py-2 rounded-lg text-sm font-medium transition-all duration-150",
                    isActive
                      ? "text-[#75141D] bg-[#F4EEE2] font-semibold"
                      : "text-[#4A3B32] hover:text-[#75141D] hover:bg-[#F4EEE2]/60"
                  )}
                >
                  {link.label}
                </Link>
              );
            })}
          </nav>

          {/* Right Action CTA */}
          <div className="hidden sm:flex items-center gap-3">
            <Link href="/packages">
              <Button variant="outline" size="sm" className="hidden md:inline-flex border-[#E8DED1] text-[#4A3B32] hover:text-[#75141D]">
                <Calendar className="w-3.5 h-3.5 mr-1.5 text-[#C98A2C]" />
                View Packages
              </Button>
            </Link>
            <Link href="/contact">
              <Button variant="gold" size="default" className="shadow-md">
                Plan My Yatra
              </Button>
            </Link>
          </div>

          {/* Mobile Menu Button */}
          <div className="flex items-center gap-2 lg:hidden">
            <Link href="/contact" className="sm:hidden">
              <Button variant="gold" size="sm" className="text-xs px-3">
                Plan Yatra
              </Button>
            </Link>
            <button
              type="button"
              onClick={() => setMobileMenuOpen(true)}
              className="p-2.5 rounded-xl border border-[#E8DED1] bg-white text-[#4A3B32] hover:bg-[#F4EEE2] hover:text-[#75141D] transition-colors"
              aria-label="Open main menu"
            >
              <Menu className="w-5 h-5" />
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Drawer */}
      <MobileMenu
        isOpen={mobileMenuOpen}
        onClose={() => setMobileMenuOpen(false)}
      />
    </header>
  );
}
