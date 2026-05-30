/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from "react";

interface LogoProps {
  className?: string;
  height?: number | string;
}

export default function Logo({ className = "h-12", height }: LogoProps) {
  return (
    <div className={`flex items-center ${className}`} style={height ? { height } : undefined}>
      <svg
        viewBox="0 0 600 150"
        xmlns="http://www.w3.org/2000/svg"
        className="w-full h-full select-none"
      >
        <defs>
          {/* Crisp 3D shadow offset */}
          <filter id="lallasExtrusion" x="-10%" y="-10%" width="130%" height="130%">
            <feDropShadow dx="0" dy="4" stdDeviation="0" flood-color="#000000" flood-opacity="1" />
            <feDropShadow dx="3" dy="3" stdDeviation="0" flood-color="#000000" flood-opacity="1" />
            <feDropShadow dx="-3" dy="3" stdDeviation="0" flood-color="#000000" flood-opacity="1" />
          </filter>

          {/* Smooth metallic/silver chrome gradient for LALLAS text face */}
          <linearGradient id="lallasChrome" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stop-color="#EAEDED" />
            <stop offset="50%" stop-color="#DDE2E3" />
            <stop offset="100%" stop-color="#BDC3C7" />
          </linearGradient>
        </defs>

        {/* Outermost LALLAS styling block */}
        <g filter="url(#lallasExtrusion)">
          {/* Extrusion level double border: outer black */}
          <text
            x="300"
            y="90"
            font-family="'Arial Black', system-ui, -apple-system, sans-serif"
            font-weight="900"
            font-size="108"
            letter-spacing="-3"
            text-anchor="middle"
            fill="none"
            stroke="#000000"
            stroke-width="16"
            stroke-linejoin="miter"
          >
            LALLAS
          </text>

          {/* Innermost outline: white shine */}
          <text
            x="300"
            y="90"
            font-family="'Arial Black', system-ui, -apple-system, sans-serif"
            font-weight="900"
            font-size="108"
            letter-spacing="-3"
            text-anchor="middle"
            fill="none"
            stroke="#FFFFFF"
            stroke-width="10"
            stroke-linejoin="miter"
          >
            LALLAS
          </text>

          {/* Sharp inner black inline stroke */}
          <text
            x="300"
            y="90"
            font-family="'Arial Black', system-ui, -apple-system, sans-serif"
            font-weight="900"
            font-size="108"
            letter-spacing="-3"
            text-anchor="middle"
            fill="none"
            stroke="#000000"
            stroke-width="4.5"
            stroke-linejoin="miter"
          >
            LALLAS
          </text>

          {/* Front metallic face */}
          <text
            x="300"
            y="90"
            font-family="'Arial Black', system-ui, -apple-system, sans-serif"
            font-weight="900"
            font-size="108"
            letter-spacing="-3"
            text-anchor="middle"
            fill="url(#lallasChrome)"
          >
            LALLAS
          </text>
        </g>

        {/* LUXURY COMFORT secondary text */}
        <g>
          {/* Thick black outline shadow to separate the subtitle */}
          <text
            x="300"
            y="130"
            font-family="'Arial Black', system-ui, -apple-system, sans-serif"
            font-weight="900"
            font-size="19"
            font-style="italic"
            letter-spacing="5.5"
            text-anchor="middle"
            fill="none"
            stroke="#000000"
            stroke-width="5.5"
            stroke-linejoin="round"
          >
            LUXURY COMFORT
          </text>

          {/* Crisp white text layout matching the logo */}
          <text
            x="300"
            y="130"
            font-family="'Arial Black', system-ui, -apple-system, sans-serif"
            font-weight="900"
            font-size="19"
            font-style="italic"
            letter-spacing="5.5"
            text-anchor="middle"
            fill="#FFFFFF"
          >
            LUXURY COMFORT
          </text>
        </g>
      </svg>
    </div>
  );
}
