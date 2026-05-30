/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from "react";
import { SERVICES } from "../data";
import {
  Bus,
  Compass,
  Ship,
  Users,
  Building,
  Hotel,
  Car,
  GraduationCap,
  Briefcase,
  Palmtree,
  Utensils,
  Sparkles,
  Search,
  ArrowRight
} from "lucide-react";

const ICON_MAP: Record<string, React.ComponentType<{ className?: string }>> = {
  Bus,
  Compass,
  Ship,
  Users,
  Building,
  Hotel,
  Car,
  GraduationCap,
  Briefcase,
  Palmtree,
  Utensils,
  Sparkles,
};

export default function Services() {
  const [activeCategory, setActiveCategory] = useState<string>("All");

  const categories = ["All", "Bus Rentals", "Planning Services", "Experiential Stay", "Vacation Types"];

  const filteredServices = activeCategory === "All"
    ? SERVICES
    : SERVICES.filter(s => s.category === activeCategory || s.title.includes(activeCategory) || activeCategory === "Vacation Types" && ["Family Tours", "Pilgrimage Tours", "Kerala Specials", "All Inclusive", "Student Specials", "Business Planning"].includes(s.category));

  // Secondary fallback matching filter for customized vacation categories
  const getDisplayServices = () => {
    if (activeCategory === "All") return SERVICES;
    if (activeCategory === "Bus Rentals") {
      return SERVICES.filter(s => ["Bus Rentals", "Vehicle Rentals"].includes(s.category));
    }
    if (activeCategory === "Planning Services") {
      return SERVICES.filter(s => ["Planning Services", "Events", "All Inclusive"].includes(s.category));
    }
    if (activeCategory === "Experiential Stay") {
      return SERVICES.filter(s => ["Experiential Stay", "Lodging"].includes(s.category));
    }
    if (activeCategory === "Vacation Types") {
      return SERVICES.filter(s => ["Vacation Types", "Specialized Tours", "Student Specials", "Business Planning", "Kerala Specials"].includes(s.category));
    }
    return SERVICES;
  };

  const displayList = getDisplayServices();

  const handleServiceClick = () => {
    const el = document.getElementById("enquiry-section");
    if (el) {
      el.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  return (
    <section id="services" className="py-24 bg-bento-dark overflow-hidden border-t border-white/5">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header Block */}
        <div className="text-center max-w-3xl mx-auto space-y-4">
          <span className="text-bento-gold font-mono text-xs uppercase tracking-widest font-bold bg-bento-gold/10 px-3.5 py-1.5 rounded-lg border border-bento-gold/20">
            What We Do
          </span>
          <h2 className="text-3xl md:text-5xl font-black text-white tracking-tight">
            Our Elite Travel Service Offerings
          </h2>
          <p className="text-slate-400 text-sm md:text-base leading-relaxed">
            LALLAS TOURS & TRAVELS handles total travel experiences based out of Malappuram, Kerala. We provide custom transport solutions and beautifully pre-planned resort packages.
          </p>
        </div>

        {/* Categories Tab Navigation */}
        <div className="mt-12 flex flex-wrap items-center justify-center gap-2.5">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`cursor-pointer px-5 py-2.5 text-xs md:text-sm font-bold rounded-xl border transition-all duration-300 ${
                activeCategory === cat
                  ? "bg-bento-gold border-bento-gold text-bento-dark shadow-lg shadow-bento-gold/15"
                  : "bg-bento-card border-white/10 text-slate-400 hover:text-white hover:border-bento-gold/30"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Services Grid layout */}
        <div className="mt-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {displayList.map((service, index) => {
            const IconComponent = ICON_MAP[service.iconName] || Compass;
            return (
              <div
                key={service.id}
                onClick={handleServiceClick}
                className="group border border-white/10 rounded-3xl p-6 bg-bento-card/50 bento-card-hover cursor-pointer flex flex-col justify-between"
              >
                <div>
                  {/* Icon badge */}
                  <div className="w-12 h-12 rounded-xl bg-bento-dark border border-white/10 flex items-center justify-center text-bento-gold group-hover:text-white group-hover:bg-bento-emerald group-hover:border-bento-emerald/40 transition-all duration-300">
                    <IconComponent className="h-6 w-6" />
                  </div>

                  {/* Service Title */}
                  <h3 className="mt-5 text-lg sm:text-xl font-bold text-slate-100 group-hover:text-bento-gold transition-colors duration-250">
                    {service.title}
                  </h3>

                  {/* Description */}
                  <p className="mt-3 text-xs sm:text-sm text-slate-400 leading-relaxed font-normal">
                    {service.description}
                  </p>
                </div>

                <div className="mt-6 flex items-center space-x-1.5 text-xs text-bento-emerald/90 font-bold tracking-wider group-hover:text-bento-gold uppercase transition-all duration-305">
                  <span>Enquire Now</span>
                  <ArrowRight className="h-3.5 w-3.5 group-hover:translate-x-1.5 transition-transform" />
                </div>
              </div>
            );
          })}
        </div>

        {/* Warning Indicator: We do not do Flight/Hotel Commissions */}
        <div className="mt-16 bg-bento-card/40 border border-white/10 rounded-2xl p-6 max-w-3xl mx-auto flex flex-col sm:flex-row items-center sm:items-start space-y-4 sm:space-y-0 sm:space-x-4">
          <div className="p-2.5 bg-bento-emerald/10 text-bento-emerald rounded-xl border border-bento-emerald/20">
            <Sparkles className="h-6 w-6" />
          </div>
          <div>
            <h4 className="text-sm font-bold text-slate-200">Our Operational Focus</h4>
            <p className="text-xs text-slate-400 mt-1 leading-relaxed">
              We operate exclusively as deep experiential tour operators and direct bus coordinators. We are NOT a flight ticketing counter or generic third-party hotel affiliate engine. We provide fully coordinated experiences using direct fleet logistics.
            </p>
          </div>
        </div>

      </div>
    </section>
  );
}
