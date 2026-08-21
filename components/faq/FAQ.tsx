"use client";

import React, { useState } from "react";
import { faqData } from "@/lib/data/faq";
import {
  Accordion,
  AccordionItem,
  AccordionTrigger,
  AccordionContent,
} from "@/components/ui/accordion";
import { HelpCircle, Phone, Sparkles, MessageCircle } from "lucide-react";
import { siteConfig } from "@/lib/data/navigation";
import { Button } from "@/components/ui/button";

export function FAQ() {
  const [selectedCategory, setSelectedCategory] = useState<string>("All");

  const categories = ["All", "General", "Darshan & Stays", "Transport & Seniors", "Booking"];

  const filteredFaqs =
    selectedCategory === "All"
      ? faqData
      : faqData.filter((faq) => faq.category === selectedCategory);

  return (
    <section id="faq" className="py-16 sm:py-24 bg-[#FAF7F0] border-t border-[#E8DED1] relative">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-12">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#F4EEE2] border border-[#E8DED1] text-xs font-semibold text-[#75141D] mb-3">
            <HelpCircle className="w-3.5 h-3.5 text-[#C98A2C]" />
            <span>Got Questions?</span>
          </div>

          <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-bold text-[#1E1B18] tracking-tight">
            Frequently Asked <span className="gold-gradient-text">Questions</span>
          </h2>

          <p className="mt-4 text-base text-[#5A524A] leading-relaxed">
            Everything you need to know about booking, darshan guidelines, accommodation,
            and senior citizen arrangements in Tirupati.
          </p>
        </div>

        {/* Filter Tabs */}
        <div className="flex flex-wrap items-center justify-center gap-2 mb-10">
          {categories.map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setSelectedCategory(cat)}
              className={`px-4 py-2 rounded-full text-xs font-semibold transition-all duration-200 ${
                selectedCategory === cat
                  ? "bg-[#75141D] text-white shadow-sm"
                  : "bg-white border border-[#E8DED1] text-[#4A3B32] hover:bg-[#F4EEE2]"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Accordion List */}
        <div className="bg-white rounded-3xl border border-[#E8DED1] p-6 sm:p-8 shadow-sm">
          <Accordion type="single" collapsible defaultValue="faq-1" className="w-full">
            {filteredFaqs.map((faq) => (
              <AccordionItem key={faq.id} value={faq.id}>
                <AccordionTrigger className="text-left font-serif font-semibold text-[#1E1B18] hover:text-[#75141D]">
                  {faq.question}
                </AccordionTrigger>
                <AccordionContent className="text-sm text-[#5A524A] leading-relaxed">
                  {faq.answer}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>

        {/* Quick Assistance Banner */}
        <div className="mt-10 p-6 rounded-2xl bg-[#75141D] text-white flex flex-col sm:flex-row items-center justify-between gap-4 text-center sm:text-left">
          <div>
            <h4 className="font-serif text-lg font-bold">Have a specific question not listed here?</h4>
            <p className="text-xs text-white/80 mt-0.5">
              Our Tirupati pilgrimage coordinators are available 24/7 to assist your family.
            </p>
          </div>
          <div className="flex items-center gap-3">
            <a href={`tel:${siteConfig.phone}`}>
              <Button variant="white" size="sm" className="font-semibold">
                <Phone className="w-3.5 h-3.5 mr-1.5 text-[#75141D]" />
                Call Helpline
              </Button>
            </a>
            <a
              href={`https://wa.me/${siteConfig.whatsappPhone.replace(/[^0-9]/g, "")}`}
              target="_blank"
              rel="noopener noreferrer"
            >
              <Button variant="gold" size="sm" className="font-semibold">
                <MessageCircle className="w-3.5 h-3.5 mr-1.5" />
                WhatsApp Us
              </Button>
            </a>
          </div>
        </div>

      </div>
    </section>
  );
}
