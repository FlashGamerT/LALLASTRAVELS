/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from "react";
import { ShieldCheck, Users, Bus, Heart, Gift, HelpCircle, CheckCircle2, Trophy, Clock, BadgePercent } from "lucide-react";

export default function WhyChooseUs() {
  const [giftUnwrapped, setGiftUnwrapped] = useState(false);

  const keyPoints = [
    {
      title: "Trusted Travel Partner",
      description: "Over a decade of rich local background managing group transfers and complex long-distance tour networks from Malappuram.",
      icon: ShieldCheck,
      colorClass: "text-blue-500 bg-blue-500/10 border-blue-500/20"
    },
    {
      title: "Experienced Tour Planners",
      description: "Our dedicated coordinators organize perfect itineraries, avoiding rushed schedules and selecting family-approved spots.",
      icon: Trophy,
      colorClass: "text-amber-500 bg-amber-500/10 border-amber-500/20"
    },
    {
      title: "Luxury Tourist Buses",
      description: "Direct ownership of top-of-the-line buses with neon celebration grids and heavy audio setups to convert transit into a party.",
      icon: Bus,
      colorClass: "text-fuchsia-500 bg-fuchsia-500/10 border-fuchsia-500/20"
    },
    {
      title: "Family Friendly Tours",
      description: "Relaxed travel pacing, proper restroom stop coordination, and kids-friendly stays to keep multi-generation trips stress-free.",
      icon: Users,
      colorClass: "text-emerald-500 bg-emerald-500/10 border-emerald-500/20"
    },
    {
      title: "Affordable Pricing",
      description: "Complete all-inclusive packages with transparent billing. No hidden charges or surprise commissions during the trip.",
      icon: BadgePercent,
      colorClass: "text-cyan-500 bg-cyan-500/10 border-cyan-500/20"
    },
    {
      title: "Professional Support",
      description: "24/7 dedicated travel support desk ready to coordinate vehicle replacements, room adjustments, or health emergencies.",
      icon: Clock,
      colorClass: "text-purple-500 bg-purple-500/10 border-purple-500/20"
    }
  ];

  return (
    <section className="py-24 bg-bento-dark border-t border-white/5 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-center">
          
          {/* Key Advantages Column */}
          <div className="lg:col-span-7 space-y-6">
            <span className="text-bento-gold font-mono text-xs uppercase tracking-widest font-bold bg-bento-gold/10 px-3.5 py-1.5 rounded-lg border border-bento-gold/20">
              Why Choose Lallas
            </span>
            <h2 className="text-3xl md:text-5xl font-black text-white tracking-tight">
              A Higher Standard of <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-bento-emerald to-bento-gold font-extrabold">
                Group Travel Hospitality
              </span>
            </h2>
            <p className="text-slate-400 text-sm md:text-base leading-relaxed">
              We stand apart from standard transport vendors. At Team Lallas, we understand that group journeys represent core life memories. We coordinate and direct every logistical milestone natively.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 mt-10">
              {keyPoints.map((point, index) => {
                const IconComp = point.icon;
                return (
                  <div key={index} className="flex space-x-4 items-start border border-white/10 rounded-2xl p-4.5 bg-bento-card/45 bento-card-hover">
                    <div className={`p-2 rounded-xl border ${point.colorClass} shrink-0 mt-0.5`}>
                      <IconComp className="w-5 h-5" />
                    </div>
                    <div>
                      <h4 className="text-sm font-bold text-slate-100">{point.title}</h4>
                      <p className="text-xs text-slate-400 mt-1 leading-relaxed font-normal">
                        {point.description}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Interactive Surprise Gift Column */}
          <div className="lg:col-span-5 relative">
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-80 h-80 bg-bento-gold/5 rounded-full blur-3xl animate-pulse" />
            
            <div className="relative bg-bento-card border border-white/10 rounded-3xl p-8 flex flex-col items-center justify-center text-center shadow-2xl overflow-hidden group bento-card-hover">
              {/* Outer Glow neon border */}
              <div className="absolute inset-0 bg-gradient-to-r from-bento-gold/10 to-bento-emerald/10 opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none" />
              
              <div className="bg-bento-gold/10 text-bento-gold p-4 rounded-full border border-bento-gold/20 animate-bounce">
                <Gift className="w-10 h-10" />
              </div>
              
              <h3 className="text-xl font-bold text-white mt-5 text-[#D4AF37]">Surprise Gifts for Everyone!</h3>
              <p className="text-xs text-slate-400 mt-2 max-w-sm leading-relaxed font-normal">
                As praised in Faisal and Anjali's reviews, Team Lallas presents a custom secret gift token at the end of every tour.
              </p>

              <div className="mt-6 w-full">
                {!giftUnwrapped ? (
                  <button
                    onClick={() => setGiftUnwrapped(true)}
                    className="cursor-pointer w-full py-3.5 px-5 bg-gradient-to-r from-bento-gold to-yellow-650 hover:from-bento-emerald hover:to-emerald-650 text-bento-dark hover:text-white font-extrabold text-xs uppercase tracking-wider rounded-xl transition-all duration-300 shadow-lg shadow-bento-gold/10"
                  >
                    🎁 Click to Open Gift Box
                  </button>
                ) : (
                  <div className="bg-bento-dark border border-bento-emerald/20 rounded-xl p-5 text-center animate-fade-in">
                    <h4 className="text-bento-emerald font-bold text-sm">You Opened Lallas Souvenirs!</h4>
                    <p className="text-xs text-slate-300 mt-1 leading-relaxed font-normal">
                      All travelers receive customized Lallas group photo mementos, memento medals, or custom travel backpacks to remember the journey together!
                    </p>
                    <button
                      onClick={() => setGiftUnwrapped(false)}
                      className="mt-4 text-[10px] font-mono font-bold text-slate-500 hover:text-bento-gold uppercase cursor-pointer"
                    >
                      Wrap up box
                    </button>
                  </div>
                )}
              </div>

              <div className="mt-6 flex items-center space-x-1.5 text-[10px] text-slate-500 font-mono">
                <CheckCircle2 className="w-3.5 h-3.5 text-bento-emerald" />
                <span>Applicable to all family, educational, & group packages</span>
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
