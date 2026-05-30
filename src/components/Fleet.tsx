/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from "react";
import { FLEET } from "../data";
import { Check, Info, ArrowRight, Star, Heart, FileDown, Calendar } from "lucide-react";

export default function Fleet() {
  const [selectedFleet, setSelectedFleet] = useState(FLEET[0]);

  const handleBookVehicle = () => {
    const el = document.getElementById("enquiry-section");
    if (el) {
      el.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <section id="fleet" className="py-24 bg-bento-dark border-t border-white/5 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header Title */}
        <div className="text-center max-w-3xl mx-auto space-y-4">
          <span className="text-bento-gold font-mono text-xs uppercase tracking-widest font-bold bg-bento-gold/10 px-3.5 py-1.5 rounded-lg border border-bento-gold/20">
            Our Elite Fleet
          </span>
          <h2 className="text-3xl md:text-5xl font-black text-white tracking-tight">
            Explore Lallas Luxury Vehicles
          </h2>
          <p className="text-slate-400 text-sm md:text-base leading-relaxed">
            We directly own and manage a robust set of top-tier vehicles in Malappuram. Ride with comfort, safety, and vibrant onboard celebrations.
          </p>
        </div>

        {/* Dynamic Interactive Showroom Split Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 mt-16 items-start">
          
          {/* Left Column: Horizontal Selector Menu */}
          <div className="lg:col-span-4 space-y-4">
            <h4 className="text-slate-450 font-bold uppercase tracking-widest text-[10px] mb-4">
              ★ Select Vehicle Category
            </h4>
            <div className="flex flex-col space-y-3">
              {FLEET.map((f) => (
                <button
                  key={f.id}
                  onClick={() => setSelectedFleet(f)}
                  className={`w-full text-left p-4.5 rounded-2xl border transition-all duration-300 flex items-center justify-between cursor-pointer ${
                    selectedFleet.id === f.id
                      ? "bg-bento-gold border-bento-gold text-bento-dark shadow-xl font-bold"
                      : "bg-bento-card border-white/10 text-slate-350 hover:bg-bento-card/85 hover:border-bento-gold/30"
                  }`}
                >
                  <div>
                    <span className={`text-xs font-mono tracking-wider font-semibold block ${selectedFleet.id === f.id ? "text-bento-dark" : "text-bento-gold"}`}>
                      {f.capacity}
                    </span>
                    <span className="font-extrabold text-sm block mt-1">{f.name}</span>
                  </div>
                  <ChevronRightIcon className={`w-4 h-4 transition-transform duration-300 ${selectedFleet.id === f.id ? "text-bento-dark translate-x-1" : "text-slate-600"}`} />
                </button>
              ))}
            </div>

            <div className="bg-bento-card border border-white/10 rounded-2xl p-5 mt-6">
              <div className="flex items-center space-x-2.5 text-xs text-bento-emerald font-bold uppercase tracking-wider">
                <Heart className="w-4 h-4 text-bento-emerald animate-pulse" />
                <span>Malappuram Permit Ready</span>
              </div>
              <p className="text-[11px] text-slate-400 leading-relaxed mt-1.5 font-sans">
                All vehicles carry national/state transport tourist carriage permits, premium commercial insurances, experienced expert line drivers, and dual fitness certifications.
              </p>
            </div>
          </div>

          {/* Right Column: Dynamic Stage */}
          <div className="lg:col-span-8 bg-bento-card border border-white/10 rounded-3xl p-6 md:p-8 shadow-2xl relative overflow-hidden bento-card-hover">
            {/* Ambient Background Decorative Glow */}
            <div className="absolute top-0 right-0 w-64 h-64 bg-bento-gold/5 rounded-full blur-3xl pointer-events-none" />

            {/* Spec Panel Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
              
              {/* Spec Image */}
              <div className="space-y-4">
                <div className="w-full h-56 rounded-2xl overflow-hidden border border-white/10 bg-bento-dark shadow-lg relative group">
                  <img
                    src={selectedFleet.imageUrl}
                    alt={selectedFleet.name}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <span className="absolute bottom-3 left-3 bg-bento-dark/95 text-[10px] text-bento-gold font-bold tracking-widest uppercase py-1 px-3.5 rounded border border-white/10 font-mono">
                    {selectedFleet.type}
                  </span>
                </div>
                
                <p className="text-xs text-slate-450 italic">
                  * Dynamic neon color light setup can be toggled via panel triggers inside the bus!
                </p>
              </div>

              {/* Spec Details */}
              <div className="space-y-5">
                <div>
                  <span className="text-xs font-mono text-bento-gold font-bold tracking-wider block">
                    ★ Premium Standard
                  </span>
                  <h3 className="text-2xl md:text-3xl font-black text-white mt-1 leading-tight">
                    {selectedFleet.name}
                  </h3>
                  <p className="text-xs text-slate-400 mt-2 font-normal leading-relaxed">
                    {selectedFleet.description}
                  </p>
                </div>

                <hr className="border-white/10" />

                <div>
                  <h4 className="text-xs font-bold text-slate-200 tracking-wide uppercase mb-3 text-bento-gold">
                    Premium Onboard Amenities:
                  </h4>
                  <div className="grid grid-cols-2 gap-2">
                    {selectedFleet.features.map((feature, idx) => (
                      <div key={idx} className="flex items-center space-x-1.5 text-xs text-slate-300 font-semibold">
                        <Check className="w-3.5 h-3.5 text-bento-emerald shrink-0" />
                        <span>{feature}</span>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="pt-4 flex flex-col sm:flex-row gap-3">
                  <button
                    onClick={handleBookVehicle}
                    className="cursor-pointer bg-bento-gold hover:bg-bento-emerald hover:text-white text-bento-dark font-extrabold text-xs uppercase tracking-wider py-3.5 px-6 rounded-xl transition-all duration-300 text-center"
                  >
                    Request Vehicle Quote
                  </button>
                  <a
                    href="tel:+919544871697"
                    className="border border-white/10 hover:border-bento-gold text-slate-200 hover:text-white font-extrabold text-xs uppercase tracking-wider py-3.5 px-6 rounded-xl transition-all duration-300 text-center"
                  >
                    Call Reservation
                  </a>
                </div>
              </div>

            </div>

          </div>

        </div>

      </div>
    </section>
  );
}

function ChevronRightIcon({ className }: { className?: string }) {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2.5} stroke="currentColor" className={className}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M8.25 4.5l7.5 7.5-7.5 7.5" />
    </svg>
  );
}
