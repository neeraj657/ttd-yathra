import React from "react";
import { notFound } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import { packagesData } from "@/lib/data/packages";
import { Navbar } from "@/components/navbar/Navbar";
import { Footer } from "@/components/footer/Footer";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import {
  Clock,
  CheckCircle2,
  XCircle,
  Sparkles,
  MapPin,
  Calendar,
  ShieldCheck,
  ArrowRight,
  Phone,
} from "lucide-react";
import { siteConfig } from "@/lib/data/navigation";

export function generateStaticParams() {
  return packagesData.map((pkg) => ({
    slug: pkg.slug,
  }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const pkg = packagesData.find((p) => p.slug === slug);
  if (!pkg) return { title: "Package Not Found | TTD Yatra" };

  return {
    title: `${pkg.title} | TTD Yatra Tirupati`,
    description: pkg.description,
  };
}

export default async function PackageDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const pkg = packagesData.find((p) => p.slug === slug);

  if (!pkg) {
    notFound();
  }

  return (
    <div className="flex flex-col min-h-screen">
      <Navbar />
      <main className="flex-1 bg-[#FDFBF7] pb-20">
        
        {/* Hero Header */}
        <div className="relative h-72 sm:h-96 w-full bg-[#19120E]">
          <Image
            src={pkg.heroImage}
            alt={pkg.title}
            fill
            priority
            className="object-cover opacity-80"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#FDFBF7] via-black/50 to-black/30" />

          <div className="absolute bottom-6 left-0 right-0">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
              <div className="flex items-center gap-2 mb-2">
                <Badge variant="goldFilled">
                  {pkg.duration} &bull; {pkg.nights}
                </Badge>
                {pkg.isPopular && (
                  <Badge variant="default" className="bg-[#75141D] text-white">
                    Most Popular
                  </Badge>
                )}
              </div>
              <h1 className="font-serif text-3xl sm:text-5xl font-bold text-[#1E1B18] sm:text-white drop-shadow-xs">
                {pkg.title}
              </h1>
              <p className="text-sm sm:text-base text-[#5A524A] sm:text-amber-100 max-w-2xl mt-1">
                {pkg.tagline}
              </p>
            </div>
          </div>
        </div>

        {/* Content Container */}
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
            
            {/* Left Content Area (8 Cols) */}
            <div className="lg:col-span-8 space-y-10">
              
              {/* Package Overview */}
              <div className="bg-white p-6 sm:p-8 rounded-3xl border border-[#E8DED1]">
                <h2 className="font-serif text-2xl font-bold text-[#1E1B18] mb-3">
                  Overview & Experience
                </h2>
                <p className="text-base text-[#5A524A] leading-relaxed mb-6">
                  {pkg.description}
                </p>

                <div className="p-4 rounded-2xl bg-[#FAF7F0] border border-[#E8DED1]">
                  <h3 className="text-xs font-bold text-[#75141D] uppercase tracking-wider mb-1">
                    Ideal For:
                  </h3>
                  <p className="text-xs text-[#5A524A]">{pkg.idealFor}</p>
                </div>
              </div>

              {/* Day by Day Itinerary */}
              <div className="bg-white p-6 sm:p-8 rounded-3xl border border-[#E8DED1] space-y-6">
                <h2 className="font-serif text-2xl font-bold text-[#1E1B18]">
                  Detailed Day-by-Day Itinerary
                </h2>

                <div className="space-y-6 pt-2">
                  {pkg.itinerary.map((day) => (
                    <div key={day.day} className="relative pl-6 border-l-2 border-[#C98A2C]/40 space-y-2">
                      <div className="absolute -left-[9px] top-0 w-4 h-4 rounded-full bg-[#75141D] border-2 border-white" />
                      <div className="flex items-center gap-2">
                        <span className="text-xs font-bold uppercase tracking-wider text-[#9E6A1C] bg-[#F4EEE2] px-2 py-0.5 rounded">
                          Day 0{day.day}
                        </span>
                        <h3 className="font-serif text-lg font-bold text-[#1E1B18]">
                          {day.title}
                        </h3>
                      </div>
                      <ul className="space-y-2 pt-2">
                        {day.activities.map((activity, i) => (
                          <li key={i} className="text-sm text-[#5A524A] flex items-start gap-2.5">
                            <span className="text-[#C98A2C] font-bold">&bull;</span>
                            <span>{activity}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </div>
              </div>

              {/* Inclusions & Exclusions */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="bg-white p-6 rounded-3xl border border-emerald-100">
                  <h3 className="text-sm font-bold uppercase tracking-wider text-emerald-800 flex items-center gap-2 mb-4">
                    <CheckCircle2 className="w-5 h-5 text-emerald-600" />
                    Inclusions
                  </h3>
                  <ul className="space-y-2.5 text-xs text-[#4A3B32]">
                    {pkg.inclusions.map((item, idx) => (
                      <li key={idx} className="flex items-start gap-2">
                        <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="bg-white p-6 rounded-3xl border border-rose-100">
                  <h3 className="text-sm font-bold uppercase tracking-wider text-rose-800 flex items-center gap-2 mb-4">
                    <XCircle className="w-5 h-5 text-rose-600" />
                    Exclusions
                  </h3>
                  <ul className="space-y-2.5 text-xs text-[#4A3B32]">
                    {pkg.exclusions.map((item, idx) => (
                      <li key={idx} className="flex items-start gap-2">
                        <XCircle className="w-4 h-4 text-rose-500 shrink-0 mt-0.5" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

            </div>

            {/* Right Booking Summary Box (4 Cols) */}
            <div className="lg:col-span-4 space-y-6 lg:sticky lg:top-28">
              <div className="bg-white rounded-3xl border-2 border-[#C98A2C] p-6 sm:p-8 shadow-xl">
                <span className="text-xs uppercase tracking-wider text-[#6B635B] font-bold">Package Price</span>
                <div className="flex items-baseline gap-1 my-2">
                  <span className="font-serif text-3xl font-bold text-[#75141D]">{pkg.startingPrice}</span>
                  <span className="text-xs text-[#6B635B]">/ person onwards</span>
                </div>
                <p className="text-xs text-[#6B635B] mb-6">
                  Inclusive of stay, private AC vehicle, tolls & coordinator guidance.
                </p>

                <div className="space-y-3 mb-6">
                  <div className="flex items-center gap-2 text-xs text-[#1E1B18]">
                    <ShieldCheck className="w-4 h-4 text-emerald-600" />
                    <span>Instant WhatsApp confirmation</span>
                  </div>
                  <div className="flex items-center gap-2 text-xs text-[#1E1B18]">
                    <Clock className="w-4 h-4 text-[#C98A2C]" />
                    <span>Free date reschedule up to 72 hrs prior</span>
                  </div>
                  <div className="flex items-center gap-2 text-xs text-[#1E1B18]">
                    <CheckCircle2 className="w-4 h-4 text-[#75141D]" />
                    <span>Customizable for seniors & groups</span>
                  </div>
                </div>

                <Link href={`/contact?package=${encodeURIComponent(pkg.title)}`} className="block w-full">
                  <Button variant="gold" size="lg" className="w-full justify-center shadow-lg">
                    <span>Book This Yatra</span>
                    <ArrowRight className="w-4 h-4 ml-2" />
                  </Button>
                </Link>

                <div className="pt-6 mt-6 border-t border-[#E8DED1] text-center">
                  <span className="text-xs text-[#6B635B] block mb-2">Prefer to talk directly?</span>
                  <a
                    href={`tel:${siteConfig.phone}`}
                    className="inline-flex items-center gap-2 text-sm font-semibold text-[#75141D] hover:underline"
                  >
                    <Phone className="w-4 h-4 text-[#C98A2C]" />
                    {siteConfig.phone}
                  </a>
                </div>
              </div>
            </div>

          </div>
        </div>

      </main>
      <Footer />
    </div>
  );
}
