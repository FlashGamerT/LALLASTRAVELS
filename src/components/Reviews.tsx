/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from "react";
import { REVIEWS } from "../data";
import { Star, MessageSquare, Quote, ChevronLeft, ChevronRight, CheckCircle2 } from "lucide-react";

export default function Reviews() {
  const [currentIndex, setCurrentIndex] = useState(0);

  const nextReview = () => {
    setCurrentIndex((prev) => (prev + 1) % REVIEWS.length);
  };

  const prevReview = () => {
    setCurrentIndex((prev) => (prev - 1 + REVIEWS.length) % REVIEWS.length);
  };

  const active = REVIEWS[currentIndex];

  return (
    <section id="reviews" className="py-24 bg-bento-dark border-t border-white/5 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-center">
          
          {/* Left Column: Malappuram Rating Aggregator Card */}
          <div className="lg:col-span-5 space-y-6">
            <span className="text-bento-gold font-mono text-xs uppercase tracking-widest font-bold bg-bento-gold/10 px-3.5 py-1.5 rounded-lg border border-bento-gold/20">
              Customer Feedback
            </span>
            <h2 className="text-3xl md:text-5xl font-black text-white tracking-tight">
              Loved by Local <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-bento-gold to-white font-extrabold">
                Tourism Circles
              </span>
            </h2>
            <p className="text-slate-400 text-sm md:text-base leading-relaxed">
              We take great pride in our high satisfaction standards, especially among family delegations and institutional group tours starting from Malappuram, Down Hill and local zones.
            </p>

            <div className="border border-white/10 rounded-3xl p-6.5 bg-bento-card/85 shadow-2xl relative overflow-hidden bento-card-hover">
              <div className="flex items-center space-x-4">
                <span className="text-5xl font-black text-white">4.1</span>
                <div>
                  <div className="flex text-bento-gold">
                    {[1, 2, 3, 4].map((s) => (
                      <Star key={s} className="w-5 h-5 fill-current" />
                    ))}
                    <Star className="w-5 h-5 text-slate-700 font-bold fill-current" />
                  </div>
                  <span className="text-xs text-slate-400 mt-1 block font-mono">
                    ★ 4.1 Average rating in Malappuram
                  </span>
                </div>
              </div>
              <hr className="border-white/10 my-4" />
              <div className="flex items-center space-x-2 text-xs text-bento-emerald font-bold uppercase tracking-wider">
                <CheckCircle2 className="w-4.5 h-4.5 text-bento-emerald shrink-0" />
                <span>Verified surprise gift presented on 100% tours</span>
              </div>
            </div>
          </div>

          {/* Right Column: Carousel Slider Block */}
          <div className="lg:col-span-7 relative">
            
            {/* Visual Quotes Icon Backdrops */}
            <div className="absolute -top-10 -right-5 text-bento-gold opacity-10 select-none">
              <Quote className="w-36 h-36 border-none" strokeWidth={1} />
            </div>

            <div className="bg-bento-card border border-white/10 rounded-3xl p-8 md:p-10 shadow-2xl relative overflow-hidden min-h-[300px] flex flex-col justify-between bento-card-hover">
              
              <div className="space-y-6">
                {/* Score Stars */}
                <div className="flex text-bento-gold space-x-1">
                  {Array.from({ length: active.rating }).map((_, idx) => (
                    <Star key={idx} className="w-5 h-5 fill-current" />
                  ))}
                </div>

                {/* Main comments */}
                <p className="text-slate-200 text-base md:text-lg font-medium leading-relaxed italic">
                  "{active.comment}"
                </p>
              </div>

              <div className="mt-8 flex items-center justify-between border-t border-white/10 pt-6">
                <div>
                  <h4 className="text-sm font-bold text-slate-100">{active.name}</h4>
                  <p className="text-xs text-slate-500 mt-0.5">{active.location} | Tour Date: {active.date}</p>
                </div>

                {/* Carousel navigation buttons */}
                <div className="flex space-x-2">
                  <button
                    onClick={prevReview}
                    className="p-3 rounded-xl bg-bento-dark hover:bg-bento-card text-slate-400 hover:text-bento-gold border border-white/10 cursor-pointer transition-all duration-200"
                    title="Previous Testimonial"
                  >
                    <ChevronLeft className="w-4 h-4" />
                  </button>
                  <button
                    onClick={nextReview}
                    className="p-3 rounded-xl bg-bento-dark hover:bg-bento-card text-slate-400 hover:text-bento-gold border border-white/10 cursor-pointer transition-all duration-200"
                    title="Next Testimonial"
                  >
                    <ChevronRight className="w-4 h-4" />
                  </button>
                </div>
              </div>

            </div>
          </div>

        </div>

      </div>
    </section>
  );
}
