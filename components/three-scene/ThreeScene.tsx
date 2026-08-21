"use client";

import React, { useState, useEffect } from "react";
import dynamic from "next/dynamic";
import { Sparkles, Mountain, Compass, RotateCcw, MapPin } from "lucide-react";
import { JourneyFallback } from "./JourneyFallback";

// SSR-safe dynamic import for Canvas
const DynamicJourneyCanvas = dynamic(
  () => import("./JourneyCanvas").then((mod) => mod.JourneyCanvas),
  {
    ssr: false,
    loading: () => <JourneyFallback />,
  }
);

export function ThreeScene() {
  const [isMounted, setIsMounted] = useState(false);
  const [activeMilestone, setActiveMilestone] = useState(3); // default to summit
  const [progress, setProgress] = useState(0.85);

  useEffect(() => {
    setIsMounted(true);
  }, []);

  const milestones = [
    {
      id: 0,
      name: "Alipiri Footpath",
      sub: "Step 01 &bull; 150m Alt",
      desc: "The consecrated threshold where millions of barefoot devotees begin the sacred uphill walk.",
      val: 0.05,
    },
    {
      id: 1,
      name: "Galigopuram Tower",
      sub: "Step 2,083 &bull; 650m Alt",
      desc: "The majestic breeze tower built in 16th century, offering panoramic views of Tirupati valley.",
      val: 0.38,
    },
    {
      id: 2,
      name: "Mokalla Mitta",
      sub: "Step 2,900 &bull; 920m Alt",
      desc: "The steep ascent where devotees traditionally climb on knees chanting Govinda Namavali.",
      val: 0.72,
    },
    {
      id: 3,
      name: "Ananda Nilayam Summit",
      sub: "Tirumala Sanctum &bull; 1,050m",
      desc: "The golden-gilded dome and divine inner sanctum of Lord Sri Venkateswara Swamy.",
      val: 0.98,
    },
  ];

  const handleSelectMilestone = (index: number) => {
    setActiveMilestone(index);
    setProgress(milestones[index].val);
  };

  return (
    <section id="journey" className="py-16 sm:py-24 bg-[#140E0B] text-white relative overflow-hidden">
      
      {/* Background ambient gold lighting */}
      <div className="absolute -top-32 right-1/4 w-[500px] h-[500px] bg-[#C98A2C]/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute -bottom-32 left-1/4 w-[500px] h-[500px] bg-[#75141D]/20 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-10 sm:mb-14">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/10 border border-white/20 text-xs font-semibold text-amber-300 mb-3">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Interactive 3D Pilgrimage Visualization</span>
          </div>

          <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-bold text-white tracking-tight">
            Journey to <span className="gold-gradient-text">Tirumala</span>
          </h2>

          <p className="mt-4 text-base sm:text-lg text-white/75 leading-relaxed">
            Experience the sacred ascent across the Seven Hills of Seshachalam.
            Drag to rotate the 3D hills and explore the divine route from Alipiri to Ananda Nilayam.
          </p>
        </div>

        {/* 3D Canvas & Interactive Controls Container */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          
          {/* 3D Scene Viewport */}
          <div className="lg:col-span-8 relative">
            <div className="relative rounded-3xl p-1 bg-gradient-to-b from-[#C98A2C]/40 via-white/10 to-transparent shadow-2xl">
              {isMounted ? (
                <DynamicJourneyCanvas
                  progress={progress}
                  highlightedMilestone={activeMilestone}
                />
              ) : (
                <JourneyFallback />
              )}
            </div>

            {/* Hint overlay */}
            <div className="hidden sm:flex items-center gap-2 absolute bottom-4 left-6 bg-black/60 backdrop-blur-md px-3.5 py-1.5 rounded-full border border-white/20 text-[11px] text-white/80">
              <Compass className="w-3.5 h-3.5 text-amber-400" />
              <span>Drag to rotate 3D mountain view &bull; Scroll disabled for smooth reading</span>
            </div>
          </div>

          {/* Interactive Waypoints & Narrative Sidebar */}
          <div className="lg:col-span-4 space-y-4">
            <div className="text-xs font-bold uppercase tracking-wider text-amber-400 mb-1 flex items-center gap-1.5">
              <Mountain className="w-3.5 h-3.5" />
              Sacred Mountain Milestones
            </div>

            {milestones.map((m, idx) => {
              const isSelected = activeMilestone === idx;
              return (
                <button
                  key={m.id}
                  type="button"
                  onClick={() => handleSelectMilestone(idx)}
                  className={`w-full text-left p-4 rounded-2xl border transition-all duration-300 ${
                    isSelected
                      ? "bg-gradient-to-r from-white/15 to-white/5 border-[#C98A2C] shadow-lg ring-1 ring-[#C98A2C]/50"
                      : "bg-white/5 border-white/10 hover:bg-white/10 hover:border-white/20"
                  }`}
                >
                  <div className="flex items-center justify-between mb-1.5">
                    <span className="font-serif text-base font-bold text-white">
                      {m.name}
                    </span>
                    <span className="text-[11px] font-semibold text-amber-300">
                      0{idx + 1}
                    </span>
                  </div>
                  <div
                    className="text-xs text-amber-200/90 font-medium mb-1.5"
                    dangerouslySetInnerHTML={{ __html: m.sub }}
                  />
                  <p className="text-xs text-white/70 leading-relaxed">
                    {m.desc}
                  </p>
                </button>
              );
            })}

            <div className="pt-2 text-center">
              <span className="text-xs text-white/60">
                Whether trekking the 3,550 stone steps or taking the scenic 22 km ghat road, we coordinate every step.
              </span>
            </div>
          </div>

        </div>

      </div>
    </section>
  );
}
