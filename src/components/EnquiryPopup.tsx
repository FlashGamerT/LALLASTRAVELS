/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from "react";
import { X, Sparkles } from "lucide-react";
import EnquiryForm from "./EnquiryForm";

interface EnquiryPopupProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function EnquiryPopup({ isOpen, onClose }: EnquiryPopupProps) {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-bento-dark/90 backdrop-blur-md overflow-y-auto">
      {/* Absolute overlay for easy click dismiss */}
      <div className="absolute inset-0 cursor-default" onClick={onClose} />

      {/* Actual popup body frame */}
      <div className="relative bg-bento-card border border-white/10 rounded-3xl w-full max-w-4xl max-h-[90vh] overflow-y-auto shadow-2xl z-10 animate-fade-in">
        
        {/* Absolute top Close element */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 z-20 p-2 text-slate-400 hover:text-white bg-bento-dark border border-white/10 hover:border-bento-gold rounded-full cursor-pointer transition-all"
          title="Dismiss Modal"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Form Container Wrapper */}
        <div className="p-1">
          <EnquiryForm onSuccess={() => setTimeout(onClose, 4000)} />
        </div>

      </div>
    </div>
  );
}
