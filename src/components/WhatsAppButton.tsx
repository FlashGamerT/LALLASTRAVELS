/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from "react";
import { MessageCircleHeart } from "lucide-react";

export default function WhatsAppButton() {
  const phoneNumber = "919544871697";
  const defaultMessage = "Hello LALLAS TOURS & TRAVELS, I would like information about your tour packages and bus services.";
  const encodedMessage = encodeURIComponent(defaultMessage);
  const whatsappUrl = `https://wa.me/${phoneNumber}?text=${encodedMessage}`;

  return (
    <div className="fixed bottom-6 right-6 z-50 flex flex-col items-end space-y-2">
      {/* Tiny Hover Alert */}
      <span className="bg-slate-900 border border-emerald-500/20 text-[10px] text-emerald-400 py-1.5 px-3 rounded-full font-bold shadow-xl backdrop-blur-md hidden sm:block animate-pulse">
        💬 Chat on WhatsApp
      </span>

      {/* Floating Button Orbit */}
      <a
        href={whatsappUrl}
        target="_blank"
        rel="noopener noreferrer"
        className="relative group w-14 h-14 bg-emerald-500 hover:bg-emerald-600 rounded-full flex items-center justify-center shadow-lg shadow-emerald-500/20 transition-all duration-300 transform hover:scale-108"
        title="WhatsApp Support"
      >
        {/* Radar Ring Glows */}
        <span className="absolute inset-0 rounded-full bg-emerald-500/30 animate-ping -z-10" />

        <svg
          viewBox="0 0 24 24"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="w-7 h-7 text-white fill-current"
        >
          <path d="M12.031 2C6.518 2 2.03 6.463 2.03 11.94c0 1.902.537 3.676 1.464 5.197L2 22l5.008-1.294a9.92 9.92 0 0 0 5.023 1.341c5.513 0 10.001-4.463 10.001-9.94C22.032 6.463 17.544 2 12.031 2zm0 1.656c4.606 0 8.344 3.714 8.344 8.284a8.212 8.212 0 0 1-8.344 8.284 8.29 8.29 0 0 1-4.148-1.107l-.298-.173-3.08.796.815-2.973-.197-.31a8.22 8.22 0 0 1-1.135-4.529c0-4.57 3.738-8.284 8.344-8.284zm-3.6 3.01c-.134 0-.348.05-.53.25-.181.202-.693.68-.693 1.656s.71 1.913.809 2.05c.099.136 1.398 2.146 3.388 3.013.473.206.843.33 1.133.424.476.151.91.13 1.252.079.382-.057 1.173-.48 1.339-.944.164-.465.164-.863.115-.944-.05-.08-.182-.13-.38-.23-.2-.1-.173-.48-.3-.48-.13 0-.164-.05-.28-.21-.116-.16-.628-.813-.777-.999-.148-.186-.297-.136-.446-.086-.148.05-.248.2-.38.35-.132.15-.248.3-.347.4-.1.1-.215.112-.413.012a5.215 5.215 0 0 1-1.537-1.012c-.482-.43-.807-.962-.907-1.127-.1-.163-.01-.252.09-.352.09-.09.2-.23.3-.35.1-.11.132-.186.2-.313.065-.127.032-.239-.017-.339-.05-.1-.446-1.114-.61-1.52-.16-.395-.335-.34-.46-.34z" />
        </svg>
      </a>
    </div>
  );
}
