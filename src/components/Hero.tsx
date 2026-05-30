/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from "react";
import { Sparkles, Phone, ShieldCheck, Gift, Bus, Palmtree, ArrowRight } from "lucide-react";

interface HeroProps {
  onOpenEnquiryPopup: () => void;
}

const HERO_SLIDES = [
  {
    image: "https://images.unsplash.com/photo-1602216056096-3b40cc0c9944?auto=format&fit=crop&q=80&w=1600",
    title: "Kerala Backwaters & Houseboat packages",
    subtitle: "Experience the placid lakes, cozy wooden houseboats, and traditional Kuttanad dining."
  },
  {
    image: "https://images.unsplash.com/photo-1544620347-c4fd4a3d5957?auto=format&fit=crop&q=80&w=1600",
    title: "Luxury Tourist Air Bus Fleets",
    subtitle: "Travel with premium dual-axle high-tech coaches fitted with neon LED ceiling grids and DJ sound."
  },
  {
    image: "https://images.unsplash.com/photo-1593693397690-362cb9666fc2?auto=format&fit=crop&q=80&w=1600",
    title: "Customized Munnar & South India tours",
    subtitle: "Climb through rich tea gardens, mist valleys, and gorgeous waterfalls with family bonding."
  },
  {
    image: "https://images.unsplash.com/photo-1609137144971-ce4dae4bcda1?auto=format&fit=crop&q=80&w=1600",
    title: "Devotional Pilgrimage packages",
    subtitle: "Flawlessly coordinated darshan and stay experiences to holy South Indian shrines."
  }
];

export default function Hero({ onOpenEnquiryPopup }: HeroProps) {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [isNeonMode, setIsNeonMode] = useState(false);

  // Background slider loop
  useEffect(() => {
    if (isNeonMode) return; // Freeze slide loop on neon bus view for maximum fidelity
    const interval = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % HERO_SLIDES.length);
    }, 5500);
    return () => clearInterval(interval);
  }, [isNeonMode]);

  const scrollToEnquiry = () => {
    const el = document.getElementById("enquiry-section");
    if (el) {
      el.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  return (
    <div id="hero" className="relative h-screen min-h-[600px] flex items-center justify-center overflow-hidden bg-bento-dark">
      {/* Background Media Container */}
      {!isNeonMode ? (
        <div className="absolute inset-0 z-0">
          {HERO_SLIDES.map((slide, idx) => (
            <div
              key={idx}
              className={`absolute inset-0 transition-opacity duration-1000 ease-in-out ${
                idx === currentSlide ? "opacity-30" : "opacity-0"
              }`}
            >
              <img
                src={slide.image}
                alt={slide.title}
                className="w-full h-full object-cover transform scale-102 hover:scale-105 transition-transform duration-[5500ms]"
              />
            </div>
          ))}
          {/* Base Overlays matching bento dark */}
          <div className="absolute inset-0 bg-gradient-to-t from-bento-dark via-bento-dark/65 to-bento-dark/85" />
          <div className="absolute inset-0 bg-gradient-to-r from-bento-dark/85 via-transparent to-bento-dark/50" />
        </div>
      ) : (
        /* SPECIAL LALLAS NEON NIGHT BUS EXPERIENCE */
        <div className="absolute inset-0 z-0 bg-bento-dark flex flex-col items-center justify-center overflow-hidden">
          {/* Ambient Pulsing Glow Filters */}
          <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-indigo-600/20 rounded-full blur-3xl animate-pulse" />
          <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-fuchsia-600/15 rounded-full blur-3xl animate-pulse" />
          <div className="absolute top-1/3 right-1/4 w-80 h-80 bg-bento-emerald/15 rounded-full blur-2xl dynamic-pulse" />

          {/* Handdrawn CSS High-Comfort Bus Outline Drawing with flashing colors */}
          <div className="relative w-full max-w-xl h-64 border border-white/10 rounded-3xl flex flex-col items-center justify-center px-4 backdrop-blur-sm bg-bento-card/40 shadow-2xl">
            {/* LED blinking strip above */}
            <div className="absolute -top-3 left-1/2 -translate-x-1/2 flex space-x-2 md:space-x-3 bg-bento-dark border border-white/15 px-4 py-1.5 rounded-full shadow-lg">
              <span className="w-2.5 h-2.5 bg-cyan-400 rounded-full animate-ping" />
              <span className="w-2.5 h-2.5 bg-bento-gold rounded-full animate-bounce" />
              <span className="w-2.5 h-2.5 bg-pink-500 rounded-full animate-ping" style={{ animationDelay: "200ms" }} />
              <span className="w-2.5 h-2.5 bg-bento-emerald rounded-full animate-bounce" style={{ animationDelay: "400ms" }} />
              <span className="w-2.5 h-2.5 bg-purple-500 rounded-full animate-ping" style={{ animationDelay: "600ms" }} />
            </div>

            {/* Glowing Brand typography */}
            <h3 className="text-5xl md:text-7xl font-black tracking-widest text-[#f5f5f5] text-center drop-shadow-[0_0_20px_rgba(212,175,55,0.4)] font-sans">
              LALLAS
            </h3>
            <p className="text-cyan-400 text-xs md:text-sm font-bold tracking-[0.4em] uppercase -mt-1 drop-shadow-[0_0_8px_rgba(34,211,238,0.5)]">
              LUXURY COMFORT
            </p>

            <div className="mt-4 text-center">
              <span className="inline-flex items-center space-x-1 py-1 px-3 bg-indigo-950/80 border border-white/10 text-indigo-300 text-[10px] md:text-xs rounded-full font-mono uppercase tracking-widest">
                <Bus className="h-4.5 w-4.5 text-pink-500 animate-pulse" />
                <span>Malappuram Neon Fleet Live</span>
              </span>
            </div>

            {/* Simulated Animated Equalizer Sound waves representing DJ audio */}
            <div className="absolute bottom-4 flex items-end space-x-1 h-8">
              {[12, 24, 18, 28, 14, 22, 10, 26, 16, 20, 12, 18, 24, 15, 27, 12, 22, 18].map((ht, i) => (
                <div
                  key={i}
                  className={`w-1 rounded-full bg-gradient-to-t ${
                    i % 2 === 0 ? "from-indigo-500 to-pink-500" : "from-cyan-400 to-bento-emerald"
                  }`}
                  style={{
                    height: `${ht}px`,
                    animation: `equalizerHeight 1s ease-in-out infinite alternate`,
                    animationDelay: `${i * 50}ms`
                  }}
                />
              ))}
            </div>

            {/* Sparkles / Stars inside */}
            <div className="absolute top-4 right-6 text-bento-gold animate-pulse">
              <Sparkles className="h-5 w-5" />
            </div>
          </div>

          <div className="absolute bottom-6 text-center z-10">
            <p className="text-xs text-slate-500 font-mono">
              ★ Modeling Team Lallas Custom LED Coach Night Atmosphere
            </p>
          </div>
        </div>
      )}

      {/* Floating Category Tabs indicating operator services overlay */}
      <div className="absolute bottom-12 left-1/2 -translate-x-1/2 hidden lg:flex items-center space-x-6 z-20 bg-bento-dark/80 backdrop-blur-md px-6 py-4 rounded-2xl border border-white/10">
        <div className="flex items-center space-x-2 text-slate-200 text-xs font-semibold px-3 border-r border-white/10">
          <Bus className="h-4.5 w-4.5 text-bento-gold" />
          <span>49-Seater Luxury buses</span>
        </div>
        <div className="flex items-center space-x-2 text-slate-200 text-xs font-semibold px-3 border-r border-white/10">
          <Palmtree className="h-4.5 w-4.5 text-bento-emerald" />
          <span>Kerala Backwaters</span>
        </div>
        <div className="flex items-center space-x-2 text-slate-200 text-xs font-semibold px-3 border-r border-white/10">
          <Gift className="h-4.5 w-4.5 text-pink-400" />
          <span>Surprise Tour Gifts</span>
        </div>
        <div className="flex items-center space-x-2 text-slate-200 text-xs font-semibold px-3">
          <ShieldCheck className="h-4.5 w-4.5 text-blue-400" />
          <span>Trusted Since 2012</span>
        </div>
      </div>

      {/* Main Content Card Container */}
      <div className="relative z-10 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center pt-16">
        {/* Surprise Gift Banner alert */}
        <div className="inline-flex items-center space-x-2 bg-bento-gold/10 border border-bento-gold/25 px-4 py-2 rounded-full text-bento-gold text-xs md:text-sm font-semibold tracking-wide uppercase mb-6 animate-pulse z-10">
          <Gift className="h-4 w-4" />
          <span>Includes Custom Surprise Gift for Tourists!</span>
        </div>

        {/* Hero Title */}
        <h1 className="text-4xl sm:text-6xl md:text-8xl font-black text-white tracking-tight leading-none">
          <span className="block drop-shadow-md">Making Every</span>
          <span className="block mt-2 text-transparent bg-clip-text bg-gradient-to-r from-bento-gold via-white to-bento-emerald font-extrabold pb-2 drop-shadow-lg">
            Journey Memorable
          </span>
        </h1>

        {/* Subtitle */}
        <p className="mt-6 max-w-3xl mx-auto text-base sm:text-lg text-slate-350 font-normal leading-relaxed">
          Luxury Tourist Buses, Family Tours, Pilgrimage Packages, Houseboats & Complete Holiday Experiences based in Malappuram, Kerala.
        </p>

        {/* CTA Button Block */}
        <div className="mt-10 flex flex-col sm:flex-row items-center justify-center space-y-4 sm:space-y-0 sm:space-x-4 max-w-md mx-auto">
          <button
            onClick={scrollToEnquiry}
            className="cursor-pointer w-full sm:w-auto bg-bento-gold hover:bg-bento-emerald text-bento-dark hover:text-white font-extrabold tracking-wider uppercase px-8 py-4 rounded-xl transition-all duration-300 shadow-xl shadow-bento-gold/10 flex items-center justify-center space-x-2 border border-bento-gold"
          >
            <Sparkles className="h-4.5 w-4.5" />
            <span>Enquire Now</span>
          </button>

          <a
            href="tel:+919544871697"
            className="w-full sm:w-auto bg-bento-card/80 hover:bg-bento-card text-white font-extrabold tracking-wider uppercase px-8 py-4 rounded-xl border border-white/10 hover:border-white/20 transition-all duration-300 flex items-center justify-center space-x-2"
          >
            <Phone className="h-4.5 w-4.5 text-bento-emerald" />
            <span>Call Us Now</span>
          </a>
        </div>

        {/* Interactive Neon Mode Trigger */}
        <div className="mt-12 flex justify-center items-center">
          <button
            onClick={() => setIsNeonMode(!isNeonMode)}
            className={`cursor-pointer px-4 py-2 text-xs font-mono font-bold tracking-widest uppercase rounded-full border transition-all duration-500 flex items-center space-x-2 ${
              isNeonMode
                ? "bg-fuchsia-600/20 border-fuchsia-400 text-fuchsia-300 shadow-[0_0_15px_rgba(219,39,119,0.3)] animate-pulse"
                : "bg-slate-900/80 border-slate-700 hover:border-cyan-400 text-slate-400 hover:text-cyan-400"
            }`}
          >
            <Bus className={`h-4 w-4 ${isNeonMode ? "text-fuchsia-400 animate-spin" : ""}`} />
            <span>{isNeonMode ? "Standard Cruiser Mode" : "Lallas Night Cruiser Mode"}</span>
          </button>
        </div>
      </div>

      {/* Styled Inline Keyframes for Wave Equalizer */}
      <style>{`
        @keyframes equalizerHeight {
          0% { height: 8px; }
          100% { height: 28px; }
        }
        .dynamic-pulse {
          animation: d-pulse 4s infinite alternate;
        }
        @keyframes d-pulse {
          0% { transform: scale(1); opacity: 0.3; }
          100% { transform: scale(1.2); opacity: 0.6; }
        }
      `}</style>
    </div>
  );
}
