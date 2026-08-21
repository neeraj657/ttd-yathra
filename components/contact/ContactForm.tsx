"use client";

import React, { useState, useEffect, Suspense } from "react";
import { useSearchParams } from "next/navigation";
import confetti from "canvas-confetti";
import { Button } from "@/components/ui/button";
import {
  Send,
  CheckCircle2,
  Phone,
  Mail,
  MapPin,
  Clock,
  Sparkles,
  MessageCircle,
} from "lucide-react";
import { siteConfig } from "@/lib/data/navigation";

interface FormData {
  fullName: string;
  phone: string;
  email: string;
  travelDate: string;
  travellersCount: string;
  preferredPackage: string;
  hasSeniorCitizens: boolean;
  message: string;
}

function ContactFormInner() {
  const searchParams = useSearchParams();
  const packageParam = searchParams.get("package");

  const [formData, setFormData] = useState<FormData>({
    fullName: "",
    phone: "",
    email: "",
    travelDate: "",
    travellersCount: "2",
    preferredPackage: "3-Day Family Pilgrimage",
    hasSeniorCitizens: false,
    message: "",
  });

  const [errors, setErrors] = useState<Partial<Record<keyof FormData, string>>>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  useEffect(() => {
    if (packageParam) {
      setFormData((prev) => ({
        ...prev,
        preferredPackage: decodeURIComponent(packageParam),
      }));
    }
  }, [packageParam]);

  const validate = () => {
    const errs: Partial<Record<keyof FormData, string>> = {};
    if (!formData.fullName.trim()) errs.fullName = "Please enter your full name.";
    if (!formData.phone.trim() || formData.phone.length < 10)
      errs.phone = "Please enter a valid 10-digit phone number.";
    if (!formData.email.trim() || !formData.email.includes("@"))
      errs.email = "Please enter a valid email address.";
    if (!formData.travelDate) errs.travelDate = "Please choose an estimated travel date.";
    setErrors(errs);
    return Object.keys(errs).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;

    setIsSubmitting(true);

    setTimeout(() => {
      setIsSubmitting(false);
      setIsSuccess(true);

      try {
        confetti({
          particleCount: 80,
          spread: 70,
          origin: { y: 0.6 },
          colors: ["#C98A2C", "#75141D", "#E5A93B", "#FBBF24"],
        });
      } catch (err) {
        // silent fail if canvas not available
      }
    }, 800);
  };

  if (isSuccess) {
    return (
      <div className="text-center py-12 space-y-5 animate-in fade-in zoom-in-95 duration-500">
        <div className="w-16 h-16 rounded-full bg-emerald-100 text-emerald-700 mx-auto flex items-center justify-center shadow-md">
          <CheckCircle2 className="w-10 h-10" />
        </div>
        
        <h3 className="font-serif text-3xl font-bold text-[#1E1B18]">
          Yatra Request Received!
        </h3>
        
        <p className="text-base text-[#5A524A] max-w-md mx-auto leading-relaxed">
          Thank you, <span className="font-semibold text-[#1E1B18]">{formData.fullName}</span>.
          Our senior Tirupati yatra coordinator has received your details and will contact you via phone/WhatsApp at{" "}
          <span className="font-semibold text-[#75141D]">{formData.phone}</span> shortly.
        </p>

        <div className="pt-4 flex justify-center">
          <Button
            variant="outline"
            onClick={() => {
              setIsSuccess(false);
              setFormData({
                fullName: "",
                phone: "",
                email: "",
                travelDate: "",
                travellersCount: "2",
                preferredPackage: "3-Day Family Pilgrimage",
                hasSeniorCitizens: false,
                message: "",
              });
            }}
          >
            Submit Another Request
          </Button>
        </div>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      {/* Full Name & Phone */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
        <div>
          <label className="block text-xs font-bold uppercase tracking-wider text-[#1E1B18] mb-2">
            Full Name *
          </label>
          <input
            type="text"
            placeholder="e.g. Rameshwaram Sharma"
            value={formData.fullName}
            onChange={(e) => setFormData({ ...formData, fullName: e.target.value })}
            className="w-full h-12 px-4 rounded-xl border border-[#E8DED1] bg-white text-sm text-[#1E1B18] focus:border-[#C98A2C] focus:outline-none focus:ring-2 focus:ring-[#C98A2C]/20 transition-all"
          />
          {errors.fullName && (
            <p className="text-[11px] text-rose-600 mt-1">{errors.fullName}</p>
          )}
        </div>

        <div>
          <label className="block text-xs font-bold uppercase tracking-wider text-[#1E1B18] mb-2">
            Phone / WhatsApp Number *
          </label>
          <input
            type="tel"
            placeholder="e.g. 9876543210"
            value={formData.phone}
            onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
            className="w-full h-12 px-4 rounded-xl border border-[#E8DED1] bg-white text-sm text-[#1E1B18] focus:border-[#C98A2C] focus:outline-none focus:ring-2 focus:ring-[#C98A2C]/20 transition-all"
          />
          {errors.phone && (
            <p className="text-[11px] text-rose-600 mt-1">{errors.phone}</p>
          )}
        </div>
      </div>

      {/* Email & Travel Date */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
        <div>
          <label className="block text-xs font-bold uppercase tracking-wider text-[#1E1B18] mb-2">
            Email Address *
          </label>
          <input
            type="email"
            placeholder="e.g. pilgrim@example.com"
            value={formData.email}
            onChange={(e) => setFormData({ ...formData, email: e.target.value })}
            className="w-full h-12 px-4 rounded-xl border border-[#E8DED1] bg-white text-sm text-[#1E1B18] focus:border-[#C98A2C] focus:outline-none focus:ring-2 focus:ring-[#C98A2C]/20 transition-all"
          />
          {errors.email && (
            <p className="text-[11px] text-rose-600 mt-1">{errors.email}</p>
          )}
        </div>

        <div>
          <label className="block text-xs font-bold uppercase tracking-wider text-[#1E1B18] mb-2">
            Estimated Travel Date *
          </label>
          <input
            type="date"
            value={formData.travelDate}
            onChange={(e) => setFormData({ ...formData, travelDate: e.target.value })}
            className="w-full h-12 px-4 rounded-xl border border-[#E8DED1] bg-white text-sm text-[#1E1B18] focus:border-[#C98A2C] focus:outline-none focus:ring-2 focus:ring-[#C98A2C]/20 transition-all"
          />
          {errors.travelDate && (
            <p className="text-[11px] text-rose-600 mt-1">{errors.travelDate}</p>
          )}
        </div>
      </div>

      {/* Number of Travellers & Preferred Package */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
        <div>
          <label className="block text-xs font-bold uppercase tracking-wider text-[#1E1B18] mb-2">
            Number of Travellers
          </label>
          <select
            value={formData.travellersCount}
            onChange={(e) => setFormData({ ...formData, travellersCount: e.target.value })}
            className="w-full h-12 px-4 rounded-xl border border-[#E8DED1] bg-white text-sm text-[#1E1B18] focus:border-[#C98A2C] focus:outline-none focus:ring-2 focus:ring-[#C98A2C]/20 transition-all"
          >
            <option value="1">1 Devotee (Solo)</option>
            <option value="2">2 Devotees (Couple)</option>
            <option value="3-4">3 - 4 Devotees (Family)</option>
            <option value="5-8">5 - 8 Devotees (Innova / Group)</option>
            <option value="9+">9+ Devotees (Tempo Travellers)</option>
          </select>
        </div>

        <div>
          <label className="block text-xs font-bold uppercase tracking-wider text-[#1E1B18] mb-2">
            Preferred Package
          </label>
          <select
            value={formData.preferredPackage}
            onChange={(e) => setFormData({ ...formData, preferredPackage: e.target.value })}
            className="w-full h-12 px-4 rounded-xl border border-[#E8DED1] bg-white text-sm text-[#1E1B18] focus:border-[#C98A2C] focus:outline-none focus:ring-2 focus:ring-[#C98A2C]/20 transition-all"
          >
            <option value="2-Day Tirupati Darshan">2-Day Tirupati Darshan</option>
            <option value="3-Day Family Pilgrimage">3-Day Family Pilgrimage (Most Popular)</option>
            <option value="4-Day Temple Circuit">4-Day Complete Temple Circuit</option>
            <option value="Custom Itinerary / Stays Only">Custom Itinerary / Car & Hotel Only</option>
          </select>
        </div>
      </div>

      {/* Special assistance checkbox */}
      <div className="p-4 rounded-xl bg-[#FAF7F0] border border-[#E8DED1] flex items-start gap-3">
        <input
          type="checkbox"
          id="seniorsCheck"
          checked={formData.hasSeniorCitizens}
          onChange={(e) => setFormData({ ...formData, hasSeniorCitizens: e.target.checked })}
          className="mt-1 h-4 w-4 rounded border-[#E8DED1] text-[#75141D] focus:ring-[#C98A2C]"
        />
        <label htmlFor="seniorsCheck" className="text-xs text-[#4A3B32] cursor-pointer">
          <span className="font-bold text-[#1E1B18] block">Senior Citizen / Special Care Required?</span>
          Check this if traveling with elders (65+ years), infants, or need wheelchair assistance and ground-floor rooms.
        </label>
      </div>

      {/* Additional Message */}
      <div>
        <label className="block text-xs font-bold uppercase tracking-wider text-[#1E1B18] mb-2">
          Additional Requirements / Special Notes
        </label>
        <textarea
          rows={3}
          placeholder="Tell us about your arrival flight/train time, special pooja desires, or dietary preferences..."
          value={formData.message}
          onChange={(e) => setFormData({ ...formData, message: e.target.value })}
          className="w-full p-4 rounded-xl border border-[#E8DED1] bg-white text-sm text-[#1E1B18] focus:border-[#C98A2C] focus:outline-none focus:ring-2 focus:ring-[#C98A2C]/20 transition-all resize-none"
        />
      </div>

      {/* Submit button */}
      <Button
        type="submit"
        variant="gold"
        size="lg"
        disabled={isSubmitting}
        className="w-full justify-center text-base shadow-lg"
      >
        {isSubmitting ? (
          <span className="flex items-center gap-2">
            <Clock className="w-4 h-4 animate-spin" />
            Preparing Your Yatra Request...
          </span>
        ) : (
          <span className="flex items-center gap-2">
            <Send className="w-4 h-4" />
            Request My Yatra Plan
          </span>
        )}
      </Button>

      <p className="text-[11px] text-center text-[#8C847B]">
        🔒 Your information is confidential and used solely for coordinating your Tirupati yatra.
      </p>
    </form>
  );
}

export function ContactForm() {
  return (
    <section id="contact" className="py-16 sm:py-24 bg-white relative overflow-hidden">
      {/* Background aesthetic blobs */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-[#C98A2C]/5 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-[#75141D]/5 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-14 sm:mb-18">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#F4EEE2] border border-[#E8DED1] text-xs font-semibold text-[#75141D] mb-3">
            <Sparkles className="w-3.5 h-3.5 text-[#C98A2C]" />
            <span>Personalized Yatra Assistance</span>
          </div>

          <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-bold text-[#1E1B18] tracking-tight">
            Let&apos;s Plan Your <span className="gold-gradient-text">Tirupati Yatra</span>
          </h2>

          <p className="mt-4 text-base sm:text-lg text-[#5A524A] leading-relaxed">
            Fill in your travel preferences and our Tirupati pilgrimage concierge will
            prepare a custom itinerary and transparent quote within 30 minutes.
          </p>
        </div>

        {/* Grid: Left Contact Info, Right Form */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
          
          {/* Left Column: Office & Helplines */}
          <div className="lg:col-span-5 space-y-8 bg-[#FAF7F0] rounded-3xl border border-[#E8DED1] p-8 sm:p-10">
            <div>
              <h3 className="font-serif text-2xl font-bold text-[#1E1B18] mb-2">
                Tirupati Head Office
              </h3>
              <p className="text-sm text-[#6B635B] leading-relaxed">
                Located right at the foothills of Alipiri for immediate on-ground support
                for all arriving pilgrims.
              </p>
            </div>

            <div className="space-y-5">
              <div className="flex items-start gap-4">
                <div className="w-10 h-10 rounded-xl bg-white border border-[#E8DED1] flex items-center justify-center text-[#75141D] shrink-0">
                  <MapPin className="w-5 h-5 text-[#C98A2C]" />
                </div>
                <div>
                  <h4 className="text-xs font-bold uppercase tracking-wider text-[#1E1B18]">Address</h4>
                  <p className="text-xs text-[#5A524A] mt-0.5 leading-relaxed">
                    {siteConfig.officeAddress}
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-10 h-10 rounded-xl bg-white border border-[#E8DED1] flex items-center justify-center text-[#75141D] shrink-0">
                  <Phone className="w-5 h-5 text-[#C98A2C]" />
                </div>
                <div>
                  <h4 className="text-xs font-bold uppercase tracking-wider text-[#1E1B18]">24/7 Helpline</h4>
                  <a href={`tel:${siteConfig.phone}`} className="text-sm font-semibold text-[#75141D] hover:underline block mt-0.5">
                    {siteConfig.phone}
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-10 h-10 rounded-xl bg-white border border-[#E8DED1] flex items-center justify-center text-[#75141D] shrink-0">
                  <Mail className="w-5 h-5 text-[#C98A2C]" />
                </div>
                <div>
                  <h4 className="text-xs font-bold uppercase tracking-wider text-[#1E1B18]">Email Support</h4>
                  <a href={`mailto:${siteConfig.email}`} className="text-sm text-[#4A3B32] hover:text-[#75141D] block mt-0.5">
                    {siteConfig.email}
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-10 h-10 rounded-xl bg-white border border-[#E8DED1] flex items-center justify-center text-[#75141D] shrink-0">
                  <Clock className="w-5 h-5 text-[#C98A2C]" />
                </div>
                <div>
                  <h4 className="text-xs font-bold uppercase tracking-wider text-[#1E1B18]">Operational Hours</h4>
                  <p className="text-xs text-[#5A524A] mt-0.5">
                    {siteConfig.hours}
                  </p>
                </div>
              </div>
            </div>

            {/* Quick WhatsApp direct block */}
            <div className="pt-6 border-t border-[#E8DED1]">
              <a
                href={`https://wa.me/${siteConfig.whatsappPhone.replace(/[^0-9]/g, "")}?text=Namaste,%20I%20would%20like%20to%20plan%20a%20Tirupati%20Yatra.`}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-between p-4 rounded-2xl bg-emerald-600 hover:bg-emerald-700 text-white transition-colors shadow-md"
              >
                <div className="flex items-center gap-3">
                  <MessageCircle className="w-6 h-6" />
                  <div>
                    <div className="text-xs font-bold">Chat with Coordinator</div>
                    <div className="text-[11px] text-emerald-100">Instant response on WhatsApp</div>
                  </div>
                </div>
                <span className="text-xs font-semibold underline">Chat Now &rarr;</span>
              </a>
            </div>
          </div>

          {/* Right Column: Interactive Booking Form with Suspense */}
          <div className="lg:col-span-7 bg-[#FDFBF7] rounded-3xl border border-[#E8DED1] p-8 sm:p-10 shadow-lg">
            <Suspense fallback={<div className="py-8 text-center text-sm text-[#6B635B]">Loading enquiry form...</div>}>
              <ContactFormInner />
            </Suspense>
          </div>

        </div>

      </div>
    </section>
  );
}
