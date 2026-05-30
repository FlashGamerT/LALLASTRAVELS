/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from "react";
import { GALLERY } from "../data";
import { Camera, Sparkles, Heart } from "lucide-react";

export default function TourGallery() {
  const [activeTab, setActiveTab] = useState<string>("all");

  const tabs = [
    { label: "All Photos", value: "all" },
    { label: "Family Tours", value: "family" },
    { label: "Pilgrimages", value: "pilgrimage" },
    { label: "Houseboat stays", value: "houseboat" },
    { label: "Resort Retreats", value: "resort" },
    { label: "Group Vacations", value: "group" },
    { label: "Luxury Buses", value: "buses" }
  ];

  const filteredItems = activeTab === "all"
    ? GALLERY
    : GALLERY.filter(g => g.category === activeTab);

  const handleBookNow = () => {
    const el = document.getElementById("enquiry-section");
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section id="gallery" className="py-24 bg-bento-dark border-t border-white/5 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header Block */}
        <div className="text-center max-w-3xl mx-auto space-y-4">
          <span className="text-bento-gold font-mono text-xs uppercase tracking-widest font-bold bg-bento-gold/10 px-3.5 py-1.5 rounded-lg border border-bento-gold/20">
            Tour Album
          </span>
          <h2 className="text-3xl md:text-5xl font-black text-white tracking-tight">
            Our Satisfied Travel Stories
          </h2>
          <p className="text-slate-400 text-sm md:text-base leading-relaxed">
            Flip through real captures representing cheerful memories, sacred devotion circles, and floating backwater celebrations guided by Team Lallas.
          </p>
        </div>

        {/* Tab Filters Navigation */}
        <div className="mt-12 flex flex-wrap items-center justify-center gap-2">
          {tabs.map((tab) => (
            <button
              key={tab.value}
              onClick={() => setActiveTab(tab.value)}
              className={`cursor-pointer px-4.5 py-2 text-xs md:text-sm font-bold rounded-xl border transition-all duration-300 ${
                activeTab === tab.value
                  ? "bg-bento-gold border-bento-gold text-bento-dark shadow-lg shadow-bento-gold/15"
                  : "bg-bento-card border-white/10 text-slate-400 hover:text-white hover:border-bento-gold/30 block"
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {/* Dynamic Image Grid with hover scaling and titles */}
        <div className="mt-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredItems.map((item) => (
            <div
              key={item.id}
              onClick={handleBookNow}
              className="cursor-pointer group relative h-64 border border-white/10 rounded-2xl overflow-hidden bg-bento-card shadow-lg bento-card-hover"
            >
              {/* Image Asset */}
              <img
                src={item.imageUrl}
                alt={item.title}
                className="w-full h-full object-cover group-hover:scale-106 transition-transform duration-500 ease-in-out opacity-75 group-hover:opacity-100"
              />
              
              {/* Black Gradient Info Overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-bento-dark via-bento-dark/20 to-transparent flex flex-col justify-end p-5 transition-all duration-300">
                <span className="text-[9px] font-mono text-bento-gold uppercase tracking-widest font-bold border border-bento-gold/20 self-start px-2 py-0.5 rounded bg-bento-gold/10 mb-2">
                  {item.category}
                </span>
                <h4 className="text-sm font-bold text-white leading-snug tracking-wide group-hover:text-bento-gold transition-colors">
                  {item.title}
                </h4>
                <p className="text-[10px] text-slate-405 mt-1 flex items-center space-x-1 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <Camera className="w-3.5 h-3.5 text-bento-emerald" />
                  <span>Tap to enquire about this package</span>
                </p>
              </div>

              {/* Heart Badge Indicator */}
              <div className="absolute top-4 right-4 p-2 bg-bento-dark/70 rounded-full text-slate-405 hover:text-[#ec4899] transition-colors border border-white/10 backdrop-blur-sm shadow-md">
                <Heart className="w-4 h-4" />
              </div>
            </div>
          ))}
        </div>

        {/* Footer info banner */}
        <div className="mt-12 text-center font-normal">
          <p className="text-xs text-slate-500 leading-relaxed font-normal">
            * All images represent actual partner estates, fleets, or local tourist landmarks arranged by Lallas Travels.
          </p>
        </div>

      </div>
    </section>
  );
}
