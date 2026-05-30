/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from "react";
import { FAQS } from "../data";
import { ChevronDown, HelpCircle } from "lucide-react";

export default function FaqSection() {
  const [openId, setOpenId] = useState<string | null>("faq_1"); // Default open first question

  const toggleFaq = (id: string) => {
    setOpenId(openId === id ? null : id);
  };

  return (
    <section id="faqs" className="py-24 bg-bento-dark border-t border-white/5 overflow-hidden font-normal">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header Block */}
        <div className="text-center max-w-3xl mx-auto space-y-4 mb-16">
          <span className="text-bento-gold font-mono text-xs uppercase tracking-widest font-bold bg-bento-gold/10 px-3.5 py-1.5 rounded-lg border border-bento-gold/20">
            Common Inquiries
          </span>
          <h2 className="text-3xl md:text-5xl font-black text-white tracking-tight">
            Frequently Asked Questions
          </h2>
          <p className="text-slate-400 text-sm md:text-base leading-relaxed font-normal">
            Need clarifications about our premium tourist coaches, specialized South India devotion tours, or booking rules? Expand the accordion items below.
          </p>
        </div>

        {/* Accordions Stack */}
        <div className="space-y-4">
          {FAQS.map((faq) => {
            const isOpen = openId === faq.id;
            return (
              <div
                key={faq.id}
                className="border border-white/10 rounded-2xl bg-bento-card overflow-hidden transition-all duration-300 bento-card-hover"
              >
                <button
                  onClick={() => toggleFaq(faq.id)}
                  className="cursor-pointer w-full text-left p-5 sm:p-6 flex items-start justify-between space-x-4 hover:bg-white/[2%] transition-colors focus:outline-none"
                >
                  <div className="flex items-start space-x-3.5">
                    <HelpCircle className="w-5 h-5 text-bento-gold shrink-0 mt-0.5" />
                    <span className="font-extrabold text-sm sm:text-base text-slate-100 leading-snug">
                      {faq.question}
                    </span>
                  </div>
                  <ChevronDown className={`w-5 h-5 text-slate-500 shrink-0 transition-transform duration-300 ${isOpen ? "rotate-180 text-bento-gold" : ""}`} />
                </button>

                {/* Body Content with transition */}
                <div
                  className={`transition-all duration-300 ease-in-out ${
                    isOpen ? "max-h-96 opacity-100 border-t border-white/10" : "max-h-0 opacity-0 pointer-events-none"
                  }`}
                >
                  <p className="p-5 sm:p-6 text-xs sm:text-sm text-slate-400 leading-relaxed font-normal">
                    {faq.answer}
                  </p>
                </div>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
