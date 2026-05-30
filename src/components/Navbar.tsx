/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from "react";
import { Menu, X, Phone, Lock, Sparkles, Bus } from "lucide-react";
import Logo from "./Logo";

interface NavbarProps {
  onOpenAdmin: () => void;
  onOpenEnquiryPopup: () => void;
}

export default function Navbar({ onOpenAdmin, onOpenEnquiryPopup }: NavbarProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 20) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollToSection = (id: string) => {
    setIsOpen(false);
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
    <nav
      className={`fixed top-0 left-0 w-full z-40 transition-all duration-300 ${
        isScrolled
          ? "bg-bento-dark/95 backdrop-blur-md shadow-lg border-b border-white/10 py-3"
          : "bg-gradient-to-b from-bento-dark/90 to-transparent py-5"
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between">
          {/* Logo Brand */}
          <div 
            className="flex items-center cursor-pointer group"
            onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
          >
            <Logo className="h-10 sm:h-12 w-auto transform group-hover:scale-[1.03] transition-transform duration-300" />
          </div>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-8">
            <button
              onClick={() => scrollToSection("about")}
              className="text-sm font-semibold text-slate-300 hover:text-bento-gold transition-colors duration-205"
            >
              Company Profile
            </button>
            <button
              onClick={() => scrollToSection("services")}
              className="text-sm font-semibold text-slate-300 hover:text-bento-gold transition-colors duration-205"
            >
              Our Services
            </button>
            <button
              onClick={() => scrollToSection("fleet")}
              className="text-sm font-semibold text-slate-300 hover:text-bento-gold transition-colors duration-205"
            >
              Our Fleet
            </button>
            <button
              onClick={() => scrollToSection("gallery")}
              className="text-sm font-semibold text-slate-300 hover:text-bento-gold transition-colors duration-205"
            >
              Gallery
            </button>
            <button
              onClick={() => scrollToSection("reviews")}
              className="text-sm font-semibold text-slate-300 hover:text-bento-gold transition-colors duration-205"
            >
              Reviews
            </button>
            <button
              onClick={() => scrollToSection("faqs")}
              className="text-sm font-semibold text-slate-300 hover:text-bento-gold transition-colors duration-205"
            >
              Faq
            </button>
          </div>

          {/* Desktop Action Handles */}
          <div className="hidden md:flex items-center space-x-4">
            {/* Quick Call */}
            <a
              href="tel:+919544871697"
              className="flex items-center space-x-2 text-bento-gold text-sm font-bold hover:text-white transition-colors py-2 px-4 rounded-xl border border-bento-gold/20 hover:border-bento-gold/50 bg-bento-gold/5"
            >
              <Phone className="h-4 w-4 text-bento-emerald" />
              <span>+91 95448 71697</span>
            </a>

            {/* Enquire CTA */}
            <button
              onClick={onOpenEnquiryPopup}
              className="bg-bento-emerald hover:bg-bento-emerald/90 text-white text-xs sm:text-sm font-bold tracking-wide uppercase px-6 py-3 rounded-xl transition-all duration-300 shadow-lg shadow-bento-emerald/10 flex items-center space-x-2 border border-white/10"
            >
              <Sparkles className="h-4 w-4" />
              <span>Book Quote</span>
            </button>

            {/* Secret Admin handle */}
            <button
              onClick={onOpenAdmin}
              title="Admin Panel"
              className="p-2 text-slate-450 hover:text-amber-500 border border-transparent hover:border-slate-800 rounded-lg transition-all"
            >
              <Lock className="h-4 w-4" />
            </button>
          </div>

          {/* Mobile Hamburguer Trigger */}
          <div className="flex items-center space-x-2 md:hidden">
            <a
              href="tel:+919544871697"
              className="p-2 bg-slate-850 border border-slate-800 text-emerald-500 rounded-lg"
              title="Call Us Now"
            >
              <Phone className="h-4 w-4" />
            </a>

            <button
              onClick={onOpenEnquiryPopup}
              className="bg-amber-500 text-slate-950 font-bold px-3 py-2 rounded-lg text-xs"
            >
              Enquire
            </button>

            <button
              onClick={() => setIsOpen(!isOpen)}
              className="p-2 text-slate-300 hover:text-white cursor-pointer"
            >
              {isOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Drawer Menu */}
      {isOpen && (
        <div className="md:hidden bg-slate-950 border-b border-amber-500/20 px-4 pt-2 pb-6 space-y-3 shadow-xl transition-all duration-300">
          <hr className="border-slate-900" />
          <div className="grid grid-cols-2 gap-2">
            <button
              onClick={() => scrollToSection("about")}
              className="text-left py-2.5 px-3 rounded-lg text-sm bg-slate-900 text-slate-200"
            >
              Company Profile
            </button>
            <button
              onClick={() => scrollToSection("services")}
              className="text-left py-2.5 px-3 rounded-lg text-sm bg-slate-900 text-slate-200"
            >
              Our Services
            </button>
            <button
              onClick={() => scrollToSection("fleet")}
              className="text-left py-2.5 px-3 rounded-lg text-sm bg-slate-900 text-slate-200"
            >
              Our Fleet
            </button>
            <button
              onClick={() => scrollToSection("gallery")}
              className="text-left py-2.5 px-3 rounded-lg text-sm bg-slate-900 text-slate-200"
            >
              Gallery
            </button>
            <button
              onClick={() => scrollToSection("reviews")}
              className="text-left py-2.5 px-3 rounded-lg text-sm bg-slate-900 text-slate-200"
            >
              Reviews
            </button>
            <button
              onClick={() => scrollToSection("faqs")}
              className="text-left py-2.5 px-3 rounded-lg text-sm bg-slate-900 text-slate-200"
            >
              FAQs
            </button>
          </div>

          <div className="flex flex-col space-y-2 pt-2">
            <a
              href="tel:+919544871697"
              className="flex items-center justify-center space-x-2 w-full py-3 bg-slate-900 rounded-lg text-slate-200 text-sm font-semibold border border-slate-800"
            >
              <Phone className="h-4 w-4 text-emerald-500" />
              <span>Call +91 95448 71697</span>
            </a>

            <div className="flex items-center justify-between">
              <span className="text-[10px] text-slate-500">LALLAS LUXURY COMFORT</span>
              <button
                onClick={() => {
                  setIsOpen(false);
                  onOpenAdmin();
                }}
                className="flex items-center space-x-1 text-xs text-slate-400 hover:text-amber-500 py-1 px-2 rounded bg-slate-900 border border-slate-800"
              >
                <Lock className="h-3.5 w-3.5" />
                <span>Admin Login</span>
              </button>
            </div>
          </div>
        </div>
      )}
    </nav>
  );
}
