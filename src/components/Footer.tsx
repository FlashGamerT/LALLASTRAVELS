/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from "react";
import { Mail, Phone, MapPin, Instagram, Bus, Heart, Send, Check } from "lucide-react";
import Logo from "./Logo";

export default function Footer() {
  const [emailSubscription, setEmailSubscription] = useState("");
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (!emailSubscription.trim()) return;
    setSubscribed(true);
    setEmailSubscription("");
    setTimeout(() => setSubscribed(false), 5000);
  };

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      const offset = 80; // height of navbar
      const bodyRect = document.body.getBoundingClientRect().top;
      const elementRect = element.getBoundingClientRect().top;
      const elementPosition = elementRect - bodyRect;
      const offsetPosition = elementPosition - offset;

      window.scrollTo({
        top: offsetPosition,
        behavior: "smooth"
      });
    }
  };

  return (
    <footer className="bg-bento-dark border-t border-white/5 pt-20 pb-10 overflow-hidden text-slate-400 font-normal">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-12 pb-16 border-b border-white/10">
          
          {/* Lallas company brief */}
          <div className="lg:col-span-4 space-y-5">
            <div className="flex items-center">
              <Logo className="h-12 w-auto" />
            </div>
            
            <p className="text-xs sm:text-sm leading-relaxed text-slate-405 font-normal">
              Specialized tourist bus operators and custom tour planners based in Machingal, Down Hill, Malappuram, Kerala. Experience South India journeys with top-rated luxury fleets and surprise end-to-end souvenirs!
            </p>

            <div className="flex space-x-3 text-slate-500">
              <a
                href="https://www.instagram.com/team_lallas_tour_planners/"
                target="_blank"
                rel="noopener noreferrer"
                className="p-2.5 bg-bento-card border border-white/10 hover:border-bento-gold/40 text-slate-400 hover:text-bento-gold rounded-xl transition-all"
                title="Lallas Instagram Group"
              >
                <Instagram className="h-4 w-4" />
              </a>
              <a
                href="tel:+919544871697"
                className="p-2.5 bg-bento-card border border-white/10 hover:border-bento-emerald/40 text-slate-400 hover:text-bento-emerald rounded-xl transition-all"
                title="Direct call"
              >
                <Phone className="h-4 w-4" />
              </a>
            </div>
          </div>

          {/* Quick links list */}
          <div className="lg:col-span-2 space-y-4">
            <h4 className="text-xs font-bold text-white uppercase tracking-wider font-mono">Company Linkages</h4>
            <ul className="space-y-2 text-xs">
              <li>
                <button
                  onClick={() => scrollToSection("about")}
                  className="hover:text-bento-gold transition-colors cursor-pointer"
                >
                  Our Profile
                </button>
              </li>
              <li>
                <button
                  onClick={() => scrollToSection("services")}
                  className="hover:text-bento-gold transition-colors cursor-pointer"
                >
                  Premium Services
                </button>
              </li>
              <li>
                <button
                  onClick={() => scrollToSection("fleet")}
                  className="hover:text-bento-gold transition-colors cursor-pointer"
                >
                  Interactive Fleet
                </button>
              </li>
              <li>
                <button
                  onClick={() => scrollToSection("gallery")}
                  className="hover:text-bento-gold transition-colors cursor-pointer"
                >
                  Travel Album
                </button>
              </li>
              <li>
                <button
                  onClick={() => scrollToSection("reviews")}
                  className="hover:text-bento-gold transition-colors cursor-pointer"
                >
                  Client Reviews
                </button>
              </li>
              <li>
                <button
                  onClick={() => scrollToSection("faqs")}
                  className="hover:text-bento-gold transition-colors cursor-pointer"
                >
                  FAQs
                </button>
              </li>
            </ul>
          </div>

          {/* Contact coordinates list */}
          <div className="lg:col-span-3 space-y-4">
            <h4 className="text-xs font-bold text-white uppercase tracking-wider font-mono">Malappuram Desk</h4>
            <ul className="space-y-3.5 text-xs">
              <li className="flex items-start space-x-2.5">
                <MapPin className="h-4 w-4 text-bento-gold shrink-0 mt-0.5" />
                <span>Machingal, Down Hill, Malappuram, Kerala 676519</span>
              </li>
              <li className="flex items-center space-x-2.5">
                <Phone className="h-4 w-4 text-bento-emerald shrink-0" />
                <a href="tel:+919544871697" className="hover:text-bento-gold tracking-wider font-semibold">
                  +91 95448 71697
                </a>
              </li>
              <li className="flex items-center space-x-2.5">
                <Mail className="h-4 w-4 text-cyan-400 shrink-0" />
                <span className="text-slate-500">lallastraveldesk@gmail.com</span>
              </li>
            </ul>
          </div>

          {/* Newsletter panel subscription */}
          <div className="lg:col-span-3 space-y-4">
            <h4 className="text-xs font-bold text-white uppercase tracking-wider font-mono">Get Trip Deals</h4>
            <p className="text-xs text-slate-400 leading-relaxed font-sans font-normal">
              Subscribe to get holiday packages brochures and direct operator discounts sent to your desktop inbox monthly.
            </p>
            
            <form onSubmit={handleSubscribe} className="relative mt-2">
              <input
                type="email"
                required
                placeholder="Submit your email address..."
                value={emailSubscription}
                onChange={(e) => setEmailSubscription(e.target.value)}
                className="w-full bg-bento-card border border-white/10 rounded-xl px-4.5 py-3 text-xs text-slate-100 placeholder-slate-650 focus:outline-none focus:border-bento-gold"
              />
              <button
                type="submit"
                className="cursor-pointer absolute right-2 top-1.5 p-1.5 bg-bento-gold hover:bg-bento-emerald text-bento-dark hover:text-white rounded-lg transition-colors"
                title="Enroll"
              >
                {subscribed ? <Check className="w-3.5 h-3.5" /> : <Send className="w-3.5 h-3.5" />}
              </button>
            </form>

            {subscribed && (
              <p className="text-[10px] text-bento-emerald font-mono animate-fade-in flex items-center space-x-1">
                <span>✓ Successfully enrolled in our mailing digests!</span>
              </p>
            )}
          </div>

        </div>

        {/* Legal copyright bar */}
        <div className="mt-12 pt-8 flex flex-col sm:flex-row items-center justify-between text-slate-500 text-xs gap-4 text-center">
          <p className="font-sans font-normal">
            © {new Date().getFullYear()} Lallas Tours & Travels. All Rights Reserved.
          </p>
          <p className="flex items-center justify-center space-x-1 font-mono text-[10px]/normal font-semibold">
            <span>Making Every Journey Memorable</span>
            <Heart className="h-3 w-3 text-red-600 fill-current animate-pulse" />
            <span>by Team Lallas Kerala</span>
          </p>
        </div>

      </div>
    </footer>
  );
}
