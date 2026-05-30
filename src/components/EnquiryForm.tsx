/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from "react";
import { Send, CheckCircle2, AlertCircle, Calendar, Users, MapPin, Sparkles, Bus } from "lucide-react";

interface EnquiryFormProps {
  onSuccess?: () => void;
}

export default function EnquiryForm({ onSuccess }: EnquiryFormProps) {
  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    email: "",
    destination: "",
    tourType: "Family Tour",
    travelers: 1,
    travelDate: "",
    message: ""
  });

  const [loading, setLoading] = useState(false);
  const [statusMsg, setStatusMsg] = useState<{ type: "success" | "error"; text: string } | null>(null);

  const TOUR_TYPES = [
    "Family Tour",
    "Pilgrimage Journey",
    "Luxury Tourist Bus Hire",
    "Alleppey Houseboat Package",
    "Munnar Resort Vacation",
    "Educational Group Tour",
    "Corporate Team Outing",
    "All Inclusive Holiday Package"
  ];

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setStatusMsg(null);

    // Minor local safety guards
    if (!formData.name.trim() || !formData.phone.trim() || !formData.destination.trim()) {
      setStatusMsg({ type: "error", text: "Please supply essential details: Name, Mobile, and Destination." });
      setLoading(false);
      return;
    }

    try {
      const response = await fetch("/api/enquiries", {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify(formData)
      });

      const result = await response.json();

      if (response.ok && result.success) {
        setStatusMsg({
          type: "success",
          text: `Thank you, ${formData.name}! Your free quote inquiry has been submitted. Our planners in Malappuram will reach out to you shortly via ${formData.phone}.`
        });
        // Reset state
        setFormData({
          name: "",
          phone: "",
          email: "",
          destination: "",
          tourType: "Family Tour",
          travelers: 1,
          travelDate: "",
          message: ""
        });
        if (onSuccess) onSuccess();
      } else {
        setStatusMsg({
          type: "error",
          text: result.error || "Something went wrong. Please check your inputs or try calling +91 95448 71697 directly."
        });
      }
    } catch (err) {
      console.error(err);
      setStatusMsg({
        type: "error",
        text: "Network error connecting with the Lallas travels booking server. Please try again."
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <section id="enquiry-section" className="py-24 bg-bento-dark border-t border-white/5 overflow-hidden font-normal">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-center">
          
          {/* Left Column: Context guidelines info */}
          <div className="lg:col-span-5 space-y-6">
            <span className="text-bento-gold font-mono text-xs uppercase tracking-widest font-bold bg-bento-gold/10 px-3.5 py-1.5 rounded-lg border border-bento-gold/20">
              Get Free Quotations
            </span>
            <h2 className="text-3xl md:text-5xl font-black text-white tracking-tight leading-tight">
              Ready to Book Your <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-bento-gold to-white font-extrabold">
                Next Adventure?
              </span>
            </h2>
            <p className="text-slate-400 text-sm md:text-base leading-relaxed font-normal">
              Skip the third-party commission brokers. Connect directly with Team Lallas in Malappuram for a zero-obligation custom tour package proposal.
            </p>

            <div className="space-y-4 pt-6">
              <div className="flex items-center space-x-3 text-slate-300">
                <CheckCircle2 className="w-5 h-5 text-bento-emerald shrink-0" />
                <span className="text-sm font-semibold">100% Customized Travel Itineraries</span>
              </div>
              <div className="flex items-center space-x-3 text-slate-300">
                <CheckCircle2 className="w-5 h-5 text-bento-emerald shrink-0" />
                <span className="text-sm font-semibold">Verified Direct Operator Pricing</span>
              </div>
              <div className="flex items-center space-x-3 text-slate-300">
                <CheckCircle2 className="w-5 h-5 text-bento-emerald shrink-0" />
                <span className="text-sm font-semibold">Complimentary Surprise Gifts Included</span>
              </div>
              <div className="flex items-center space-x-3 text-slate-300">
                <CheckCircle2 className="w-5 h-5 text-bento-emerald shrink-0" />
                <span className="text-sm font-semibold">Premium Neon DJ buses available</span>
              </div>
            </div>

            {/* Helpline details */}
            <hr className="border-white/10" />
            <div className="p-4 bg-bento-card/50 border border-white/10 rounded-2xl bento-card-hover">
              <span className="text-[10px] text-slate-500 font-mono block">★ Direct Booking Hotline</span>
              <a href="tel:+919544871697" className="text-lg font-black text-bento-gold block mt-1 hover:text-white transition-colors">
                +91 95448 71697
              </a>
            </div>
          </div>

          {/* Right Column: Actual interactive Form */}
          <div className="lg:col-span-7 bg-bento-card border border-white/10 rounded-3xl p-6 sm:p-8 md:p-10 shadow-2xl relative overflow-hidden bento-card-hover">
            {/* Design accents */}
            <div className="absolute top-0 left-0 w-full h-1.5 bg-gradient-to-r from-bento-gold to-bento-emerald" />
            
            <div className="flex items-center justify-between mb-8">
              <div>
                <h3 className="text-xl font-bold text-white">Tour Enquiry Form</h3>
                <p className="text-xs text-slate-500 mt-1">Fill out your travel insights below</p>
              </div>
              <div className="p-2.5 bg-bento-dark border border-white/10 rounded-xl text-bento-gold animate-pulse">
                <Sparkles className="w-5 h-5" />
              </div>
            </div>

            <form onSubmit={handleSubmit} className="space-y-5">
              
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {/* Full name */}
                <div>
                  <label htmlFor="name" className="block text-xs font-bold text-slate-400 uppercase tracking-wider mb-2">
                    Full Name <span className="text-bento-gold">*</span>
                  </label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    required
                    placeholder="e.g. Faisal Rahman"
                    value={formData.name}
                    onChange={handleInputChange}
                    className="w-full bg-bento-dark border border-white/10 focus:border-bento-gold focus:ring-bento-gold/15 rounded-xl px-4 py-3.5 text-sm text-slate-100 placeholder-slate-655 focus:outline-none focus:ring-1"
                  />
                </div>

                {/* Mobile number */}
                <div>
                  <label htmlFor="phone" className="block text-xs font-bold text-slate-400 uppercase tracking-wider mb-2">
                    Mobile Number <span className="text-bento-gold">*</span>
                  </label>
                  <input
                    type="tel"
                    id="phone"
                    name="phone"
                    required
                    placeholder="e.g. +91 95448 71697"
                    value={formData.phone}
                    onChange={handleInputChange}
                    className="w-full bg-bento-dark border border-white/10 focus:border-bento-gold focus:ring-bento-gold/15 rounded-xl px-4 py-3.5 text-sm text-slate-100 placeholder-slate-655 focus:outline-none focus:ring-1"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {/* Email address */}
                <div>
                  <label htmlFor="email" className="block text-xs font-bold text-slate-400 uppercase tracking-wider mb-2">
                    Email Address
                  </label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    placeholder="e.g. client@gmail.com"
                    value={formData.email}
                    onChange={handleInputChange}
                    className="w-full bg-bento-dark border border-white/10 focus:border-bento-gold rounded-xl px-4 py-3.5 text-sm text-slate-100 placeholder-slate-655 focus:outline-none"
                  />
                </div>

                {/* Target Destination */}
                <div>
                  <label htmlFor="destination" className="block text-xs font-bold text-slate-400 uppercase tracking-wider mb-2">
                    Destination <span className="text-bento-gold">*</span>
                  </label>
                  <input
                    type="text"
                    id="destination"
                    name="destination"
                    required
                    placeholder="e.g. Munnar, Alleppey, Ooty"
                    value={formData.destination}
                    onChange={handleInputChange}
                    className="w-full bg-bento-dark border border-white/10 focus:border-bento-gold rounded-xl px-4 py-3.5 text-sm text-slate-100 placeholder-slate-655 focus:outline-none"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                {/* Tour Type Dropdown */}
                <div className="sm:col-span-2">
                  <label htmlFor="tourType" className="block text-xs font-bold text-slate-400 uppercase tracking-wider mb-2">
                    Tour Type / Service Desired <span className="text-bento-gold">*</span>
                  </label>
                  <select
                    id="tourType"
                    name="tourType"
                    value={formData.tourType}
                    onChange={handleInputChange}
                    className="w-full bg-bento-dark border border-white/10 focus:border-bento-gold rounded-xl px-4 py-3.5 text-sm text-slate-200 focus:outline-none"
                  >
                    {TOUR_TYPES.map((type) => (
                      <option key={type} value={type} className="bg-bento-card">
                        {type}
                      </option>
                    ))}
                  </select>
                </div>

                {/* Travelers count */}
                <div>
                  <label htmlFor="travelers" className="block text-xs font-bold text-slate-400 uppercase tracking-wider mb-2">
                    Travelers <span className="text-bento-gold">*</span>
                  </label>
                  <input
                    type="number"
                    id="travelers"
                    name="travelers"
                    required
                    min={1}
                    value={formData.travelers}
                    onChange={handleInputChange}
                    className="w-full bg-bento-dark border border-white/10 focus:border-bento-gold rounded-xl px-4 py-3.5 text-sm text-slate-150 focus:outline-none"
                  />
                </div>
              </div>

              {/* Target Travel Date */}
              <div>
                <label htmlFor="travelDate" className="block text-xs font-bold text-slate-400 uppercase tracking-wider mb-2 flex items-center space-x-1">
                  <Calendar className="w-3.5 h-3.5 text-slate-500" />
                  <span>Proposed Travel Date</span>
                </label>
                <input
                  type="date"
                  id="travelDate"
                  name="travelDate"
                  value={formData.travelDate}
                  onChange={handleInputChange}
                  className="w-full bg-bento-dark border border-white/10 focus:border-bento-gold rounded-xl px-4 py-3.5 text-sm text-slate-200 focus:outline-none"
                />
              </div>

              {/* Message remarks */}
              <div>
                <label htmlFor="message" className="block text-xs font-bold text-slate-400 uppercase tracking-wider mb-2">
                  Special requests or Message
                </label>
                <textarea
                  id="message"
                  name="message"
                  rows={3}
                  placeholder="e.g. Requesting a 49-seater AC tourist bus with full neon lighting and specific resort lists in Munnar..."
                  value={formData.message}
                  onChange={handleInputChange}
                  className="w-full bg-bento-dark border border-white/10 focus:border-bento-gold focus:ring-bento-gold/15 rounded-xl px-4 py-3.5 text-sm text-slate-100 placeholder-slate-655 focus:outline-none focus:ring-1"
                />
              </div>

              {/* Message Alerts wrapper */}
              {statusMsg && (
                <div
                  className={`p-4 rounded-xl border flex items-start space-x-3 text-xs sm:text-sm animate-fade-in ${
                    statusMsg.type === "success"
                      ? "bg-bento-emerald/10 border-bento-emerald/20 text-bento-emerald"
                      : "bg-red-500/10 border-red-500/20 text-red-400"
                  }`}
                >
                  {statusMsg.type === "success" ? (
                    <CheckCircle2 className="w-5 h-5 text-bento-emerald shrink-0" />
                  ) : (
                    <AlertCircle className="w-5 h-5 text-red-500 shrink-0" />
                  )}
                  <span>{statusMsg.text}</span>
                </div>
              )}

              {/* Submit trigger */}
              <button
                type="submit"
                disabled={loading}
                className={`cursor-pointer w-full py-4 bg-bento-gold hover:bg-bento-emerald text-bento-dark hover:text-white font-extrabold text-xs sm:text-sm uppercase tracking-widest rounded-xl transition-all duration-300 shadow-xl shadow-bento-gold/10 flex items-center justify-center space-x-2 ${
                  loading ? "opacity-50 cursor-not-allowed" : ""
                }`}
              >
                {loading ? (
                  <>
                    <span className="w-4 h-4 rounded-full border-2 border-bento-dark border-t-transparent animate-spin" />
                    <span>Contacting Tour Desk...</span>
                  </>
                ) : (
                  <>
                    <Send className="w-4.5 h-4.5" />
                    <span>Get Free Quote</span>
                  </>
                )}
              </button>

            </form>
          </div>
        </div>

      </div>
    </section>
  );
}
