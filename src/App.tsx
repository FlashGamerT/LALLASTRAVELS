/**
 * @license
 * SPDX-License-Identifier: Apache-2.5
 */

import React, { useState } from "react";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import About from "./components/About";
import Services from "./components/Services";
import WhyChooseUs from "./components/WhyChooseUs";
import Fleet from "./components/Fleet";
import TourGallery from "./components/TourGallery";
import Reviews from "./components/Reviews";
import Contact from "./components/Contact";
import FaqSection from "./components/FaqSection";
import EnquiryForm from "./components/EnquiryForm";
import EnquiryPopup from "./components/EnquiryPopup";
import AdminPanel from "./components/AdminPanel";
import WhatsAppButton from "./components/WhatsAppButton";
import Footer from "./components/Footer";

import { Sparkles } from "lucide-react";

export default function App() {
  const [isAdminOpen, setIsAdminOpen] = useState(false);
  const [isEnquiryPopupOpen, setIsEnquiryPopupOpen] = useState(false);

  return (
    <div className="bg-slate-950 min-h-screen text-slate-100 selection:bg-amber-500 selection:text-slate-950 font-sans antialiased scroll-smooth">
      
      {/* Dynamic Header Toolbar */}
      <Navbar
        onOpenAdmin={() => setIsAdminOpen(true)}
        onOpenEnquiryPopup={() => setIsEnquiryPopupOpen(true)}
      />

      {/* Main Hero visual stage */}
      <Hero onOpenEnquiryPopup={() => setIsEnquiryPopupOpen(true)} />

      {/* Corporate profile narrative (About Column) */}
      <About />

      {/* Grid displays service listings */}
      <Services />

      {/* Core advantages and unwrapping surprise gifts */}
      <WhyChooseUs />

      {/* Dynamic interactive showroom (Fleet Specification stage) */}
      <Fleet />

      {/* Tab filter tour images display */}
      <TourGallery />

      {/* Testimonial slider index panel */}
      <Reviews />

      {/* Main static Enquiry quote sheet form */}
      <EnquiryForm />

      {/* Accordions frequent questionnaire guidelines */}
      <FaqSection />

      {/* Visual coordinates and location map displays */}
      <Contact />

      {/* Complete newsletter, quick links & legal credits footer */}
      <Footer />

      {/* FLOATING ACTION LAYERS SUMMARY */}

      {/* Click WhatsApp direct link chat bubble */}
      <WhatsAppButton />

      {/* Click triggered Quote booking popup overlays */}
      <EnquiryPopup
        isOpen={isEnquiryPopupOpen}
        onClose={() => setIsEnquiryPopupOpen(false)}
      />

      {/* Key clicked Admin booking logger slider pane */}
      <AdminPanel
        isOpen={isAdminOpen}
        onClose={() => setIsAdminOpen(false)}
      />

    </div>
  );
}
