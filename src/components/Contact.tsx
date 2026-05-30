/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from "react";
import { MapPin, Phone, Instagram, Mail, Clock, ShieldCheck, ExternalLink, Calendar } from "lucide-react";

export default function Contact() {
  return (
    <section id="contact" className="py-24 bg-bento-dark border-t border-white/5 overflow-hidden font-normal">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-start">
          
          {/* Left Column: Address Card & Call Details */}
          <div className="lg:col-span-5 space-y-8">
            <div className="space-y-4">
              <span className="text-bento-gold font-mono text-xs uppercase tracking-widest font-bold bg-bento-gold/10 px-3.5 py-1.5 rounded-lg border border-bento-gold/20">
                Contact Desk
              </span>
              <h2 className="text-3xl md:text-5xl font-black text-white tracking-tight">
                Connect With Lallas
              </h2>
              <p className="text-slate-400 text-sm md:text-base leading-relaxed font-normal">
                Our main booking office is located inside the Machingal commercial block of Malappuram, Kerala. Step in or call us anytime for customized pricing sheets.
              </p>
            </div>

            <div className="bg-bento-card border border-white/10 rounded-3xl p-6.5 space-y-6 shadow-2xl relative overflow-hidden bento-card-hover">
              <div className="absolute top-0 right-0 w-32 h-32 bg-bento-emerald/5 rounded-full blur-2xl pointer-events-none animate-pulse" />

              {/* Title brand */}
              <div>
                <h3 className="text-lg font-black text-white">LALLAS TOURS & TRAVELS</h3>
                <p className="text-[10px] text-bento-gold font-mono tracking-widest uppercase mt-0.5">
                  Tourist Bus Operator & Tour Planners
                </p>
              </div>

              <hr className="border-white/10" />

              {/* Information vectors list */}
              <div className="space-y-4.5">
                <div className="flex items-start space-x-3.5">
                  <div className="p-2.5 bg-bento-dark border border-white/10 rounded-xl text-bento-gold mt-0.5">
                    <MapPin className="w-5 h-5" />
                  </div>
                  <div>
                    <h5 className="text-xs font-bold text-slate-400 uppercase tracking-wider font-mono">Our Office</h5>
                    <p className="text-sm text-slate-200 mt-1 font-sans font-medium">
                      Machingal, Down Hill,<br />
                      Malappuram, Kerala 676519
                    </p>
                  </div>
                </div>

                <div className="flex items-start space-x-3.5">
                  <div className="p-2.5 bg-bento-dark border border-white/10 rounded-xl text-bento-emerald mt-0.5">
                    <Phone className="w-5 h-5" />
                  </div>
                  <div>
                    <h5 className="text-xs font-bold text-slate-400 uppercase tracking-wider font-mono">Hotline (Booking Desk)</h5>
                    <a
                      href="tel:+919544871697"
                      className="text-base font-black text-white hover:text-bento-gold mt-1 block transition-colors"
                    >
                      +91 95448 71697
                    </a>
                  </div>
                </div>

                <div className="flex items-start space-x-3.5">
                  <div className="p-2.5 bg-bento-dark border border-white/10 rounded-xl text-pink-500 mt-0.5">
                    <Instagram className="w-5 h-5" />
                  </div>
                  <div>
                    <h5 className="text-xs font-bold text-slate-400 uppercase tracking-wider font-mono">Instagram Community</h5>
                    <a
                      href="https://www.instagram.com/team_lallas_tour_planners/"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-sm font-bold text-indigo-300 hover:text-indigo-400 mt-1 flex items-center space-x-1.5 transition-colors group"
                    >
                      <span>@team_lallas_tour_planners</span>
                      <ExternalLink className="w-3.5 h-3.5 text-slate-500 group-hover:text-indigo-400" />
                    </a>
                  </div>
                </div>

                <div className="flex items-start space-x-3.5">
                  <div className="p-2.5 bg-bento-dark border border-white/10 rounded-xl text-cyan-400 mt-0.5">
                    <Clock className="w-5 h-5" />
                  </div>
                  <div>
                    <h5 className="text-xs font-bold text-slate-400 uppercase tracking-wider font-mono">Operational Schedule</h5>
                    <p className="text-sm text-slate-200 mt-1 font-medium">
                      Monday to Sunday : 08:30 AM to 09:30 PM
                    </p>
                  </div>
                </div>
              </div>

              <hr className="border-white/10" />

              <div className="flex items-center space-x-2 text-[10px] text-slate-500 font-mono">
                <ShieldCheck className="w-4 h-4 text-bento-emerald" />
                <span>GST Registered Tourist Carriage Agency</span>
              </div>
            </div>
          </div>

          {/* Right Column: Google map viewport */}
          <div className="lg:col-span-7 w-full h-112 md:h-128 rounded-3xl overflow-hidden border border-white/10 bg-bento-card/30 relative shadow-2xl">
            {/* Visual Header */}
            <div className="absolute top-4 left-4 z-10 bg-bento-dark/95 border border-white/15 px-4 py-2 rounded-xl backdrop-blur-md hidden sm:block">
              <span className="text-[10px] font-mono text-bento-emerald font-bold uppercase tracking-widest block">
                ★ Office Location Map
              </span>
              <span className="text-xs font-bold text-white block mt-0.5 font-sans">
                Down Hill, Malappuram
              </span>
            </div>

            <iframe
              title="LALLAS TOURS & TRAVELS Location Map"
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3916.4883908855635!2d76.0694154!3d11.0544522!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3ba64a7873b29c9f%3A0xc07ceab65261af9e!2sLallas%20Tours%20And%20Travels!5e0!3m2!1sen!2sin!4v1717080000000!5m2!1sen!2sin"
              width="100%"
              height="100%"
              style={{ border: 0 }}
              allowFullScreen={true}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              className="grayscale brightness-90 hover:grayscale-0 transition-all duration-500"
            />
          </div>

        </div>

      </div>
    </section>
  );
}
