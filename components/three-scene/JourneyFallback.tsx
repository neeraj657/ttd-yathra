import React from "react";
import { Sparkles, Mountain, MapPin, Landmark, ArrowUpRight } from "lucide-react";

export function JourneyFallback() {
  const milestones = [
    { name: "Alipiri Foot (Step 1)", height: "150m", desc: "The holy threshold where devotees begin the sacred trek." },
    { name: "Galigopuram (Step 2083)", height: "650m", desc: "Panoramic breeze tower overlooking the entire Tirupati valley." },
    { name: "Mokalla Mitta (Knee-breaker Hill)", height: "920m", desc: "Steep devotion climb testing pilgrims' resolute faith." },
    { name: "Ananda Nilayam & Temple", height: "1050m", desc: "The divine golden sanctum of Lord Sri Venkateswara Swamy." },
  ];

  return (
    <div className="w-full h-full min-h-[420px] rounded-3xl bg-gradient-to-b from-[#1F1714] via-[#2A1D1A] to-[#160E0B] p-6 sm:p-8 flex flex-col justify-between text-white border border-[#C98A2C]/30 shadow-2xl relative overflow-hidden">
      
      {/* Background aura */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-80 h-80 bg-[#C98A2C]/15 rounded-full blur-3xl pointer-events-none" />

      {/* Header */}
      <div className="relative z-10 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-lg bg-[#C98A2C]/20 border border-[#C98A2C]/40 flex items-center justify-center text-[#E5A93B]">
            <Mountain className="w-4 h-4" />
          </div>
          <div>
            <h4 className="font-serif text-lg font-bold text-amber-200">The Sacred 7 Hills Way</h4>
            <p className="text-xs text-white/70">From Alipiri Gateway to Ananda Nilayam</p>
          </div>
        </div>
        <span className="text-xs px-2.5 py-1 rounded-full bg-white/10 border border-white/20 text-amber-300">
          Seshachalam Range
        </span>
      </div>

      {/* Milestones timeline */}
      <div className="relative z-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 my-6">
        {milestones.map((m, idx) => (
          <div key={idx} className="p-4 rounded-xl bg-white/5 border border-white/10 backdrop-blur-xs">
            <div className="flex items-center justify-between text-xs text-amber-400 font-bold mb-1">
              <span>0{idx + 1}</span>
              <span>{m.height}</span>
            </div>
            <h5 className="font-serif text-sm font-semibold text-white mb-1">{m.name}</h5>
            <p className="text-xs text-white/70 leading-relaxed">{m.desc}</p>
          </div>
        ))}
      </div>

      {/* Footer */}
      <div className="relative z-10 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-white/80 pt-4 border-t border-white/10">
        <span className="flex items-center gap-1.5 text-amber-300">
          <Sparkles className="w-3.5 h-3.5" />
          3,550 Sacred Stone Steps &bull; 22 km Ghat Road
        </span>
        <span>Every curve of the mountain echoes the chant of Govinda</span>
      </div>

    </div>
  );
}
