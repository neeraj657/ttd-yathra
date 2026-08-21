import React from "react";
import { Award, Compass, HeartHandshake, ShieldCheck, Clock, Users } from "lucide-react";

export function TrustHighlights() {
  const highlights = [
    {
      icon: Award,
      title: "10+ Years Local Experience",
      desc: "Deep on-ground knowledge of Tirumala rituals and ghat schedules",
    },
    {
      icon: Compass,
      title: "Personalized Yatra Planning",
      desc: "Customized schedules for your family's specific arrival and pace",
    },
    {
      icon: HeartHandshake,
      title: "Family-Friendly Assistance",
      desc: "Dedicated care for senior citizens, toddlers, and special requests",
    },
    {
      icon: ShieldCheck,
      title: "100% Transparent Pricing",
      desc: "Upfront all-inclusive quotes with zero hidden charges or surprises",
    },
  ];

  return (
    <section className="relative z-10 -mt-4 mb-12 sm:mb-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-white rounded-2xl border border-[#E8DED1] shadow-xl p-6 sm:p-8">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8 divide-y sm:divide-y-0 sm:divide-x divide-[#E8DED1]">
            {highlights.map((item, index) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.title}
                  className={`flex items-start gap-4 ${
                    index > 0 ? "pt-4 sm:pt-0 sm:pl-6 lg:pl-8" : ""
                  }`}
                >
                  <div className="w-12 h-12 rounded-xl bg-[#F4EEE2] border border-[#E8DED1] flex items-center justify-center shrink-0 text-[#75141D] group-hover:bg-[#75141D] group-hover:text-white transition-colors">
                    <Icon className="w-6 h-6 text-[#75141D]" />
                  </div>
                  <div>
                    <h3 className="font-serif text-base font-bold text-[#1E1B18]">
                      {item.title}
                    </h3>
                    <p className="text-xs text-[#6B635B] mt-1 leading-relaxed">
                      {item.desc}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
