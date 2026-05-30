/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from "react";
import { Award, Compass, Heart, Users, ShieldCheck } from "lucide-react";

export default function About() {
  return (
    <section id="about" className="py-24 bg-bento-dark border-t border-white/5 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-center">
          
          {/* Visual Grid Column */}
          <div className="lg:col-span-5 relative">
            <div className="absolute -top-10 -left-10 w-44 h-44 bg-bento-gold/10 rounded-full blur-3xl animate-pulse" />
            <div className="absolute -bottom-10 -right-10 w-44 h-44 bg-bento-emerald/10 rounded-full blur-3xl animate-pulse" />
            
            <div className="relative border border-white/10 rounded-3xl p-6 md:p-8 bg-bento-card/50 backdrop-blur-md shadow-2xl overflow-hidden group bento-card-hover">
              {/* Corner Design Tag */}
              <div className="absolute top-0 right-0 bg-gradient-to-l from-bento-gold to-yellow-650 text-bento-dark font-black text-[10px] uppercase tracking-widest py-1.5 px-4 rounded-bl-xl shadow-lg">
                Since 2012
              </div>

              <h4 className="text-bento-gold font-mono text-xs uppercase tracking-widest mb-2 font-bold flex items-center space-x-1.5">
                <span>★ Reliable Operator</span>
              </h4>
              <p className="text-2xl font-black text-white leading-snug">
                Your trusted travel planners in Malappuram, Kerala
              </p>
              
              <hr className="border-white/10 my-6" />
              
              <div className="space-y-6">
                <div className="flex items-start space-x-3.5">
                  <div className="p-2.5 bg-bento-dark border border-white/5 text-bento-gold rounded-xl mt-1">
                    <Award className="h-5 w-5" />
                  </div>
                  <div>
                    <h5 className="text-sm font-bold text-slate-100">Gold Standard Fleet</h5>
                    <p className="text-xs text-slate-400 mt-0.5">Highly customized AC tourist buses equipped with advanced audio-visual environments and air-suspended cabins for ultimate transit ease.</p>
                  </div>
                </div>

                <div className="flex items-start space-x-3.5">
                  <div className="p-2.5 bg-bento-dark border border-white/5 text-bento-emerald rounded-xl mt-1">
                    <Heart className="h-5 w-5" />
                  </div>
                  <div>
                    <h5 className="text-sm font-bold text-slate-100">Family & Pilgrimage Experts</h5>
                    <p className="text-xs text-slate-400 mt-0.5">Deep expertise designing safe, relaxed pilgrimage itineraries and fun-filled nuclear family holidays across South India.</p>
                  </div>
                </div>

                <div className="flex items-start space-x-3.5">
                  <div className="p-2.5 bg-bento-dark border border-white/5 text-cyan-400 rounded-xl mt-1">
                    <Compass className="h-5 w-5" />
                  </div>
                  <div>
                    <h5 className="text-sm font-bold text-slate-100">Bespoke Kerala Vacations</h5>
                    <p className="text-xs text-slate-400 mt-0.5">End-to-end setups including luxury Alleppey houseboats, Munnar hill resort suites, private dinner cruise reservations, and custom souvenirs.</p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Text Description Column */}
          <div className="lg:col-span-7 space-y-6">
            <span className="text-bento-gold font-mono text-xs uppercase tracking-widest font-bold bg-bento-gold/10 px-3.5 py-1.5 rounded-lg border border-bento-gold/20">
              Company Profile
            </span>
            
            <h2 className="text-3xl md:text-5xl font-black text-white tracking-tight">
              Crafting Safe, Luxurious & <br className="hidden md:inline" />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-bento-gold to-white font-extrabold">
                Unforgettable Holidays
              </span>
            </h2>

            <p className="text-slate-300 text-base md:text-lg leading-relaxed font-normal">
              Based at Machingal in the cultural hub of Malappuram, Kerala, <strong>LALLAS TOURS & TRAVELS</strong> has established itself as the premier choice for comfortable travel experiences, luxury coach operations, and customized holiday packages.
            </p>

            <p className="text-slate-400 text-sm md:text-base leading-relaxed">
              We specialize in providing complete, stress-free travel solutions rather than simple flight or hotel ticket commissions. From managing our own fleet of elite tourist buses under vibrant neon celebration setups to organizing premium hill resorts, romantic houseboat stays, educational college tours, corporate outings, and sacred pilgrimage journeys, we take care of every minute planning element.
            </p>

            <div className="grid grid-cols-2 gap-4 pt-4">
              <div className="border border-white/10 rounded-2xl p-4.5 bg-bento-card/30 bento-card-hover">
                <span className="text-2xl font-black text-bento-gold block">10+ Years</span>
                <span className="text-xs text-slate-400 mt-1 block font-medium">Local Hospitality Leadership</span>
              </div>
              <div className="border border-white/10 rounded-2xl p-4.5 bg-bento-card/30 bento-card-hover">
                <span className="text-2xl font-black text-bento-emerald block">10,000+</span>
                <span className="text-xs text-slate-400 mt-1 block font-medium">Delighted Group Travelers</span>
              </div>
            </div>

            <div className="pt-6">
              <a
                href="#enquiry-section"
                className="inline-flex items-center space-x-2 text-sm font-bold text-bento-gold hover:text-white hover:bg-bento-gold border border-bento-gold/30 hover:border-bento-gold rounded-full py-3 px-7 transition-all duration-300 group"
              >
                <span>Plan Your Next Journey With Us</span>
                <span className="text-lg group-hover:translate-x-1.5 transition-transform">→</span>
              </a>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
