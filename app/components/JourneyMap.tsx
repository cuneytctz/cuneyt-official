"use client";

import { useLanguage } from "../context/LanguageContext";

export default function JourneyMap() {
  const { t } = useLanguage();

  return (
    <div className="journey-map-new">
      <svg
        viewBox="0 0 600 300"
        width="100%"
        role="img"
        aria-label="Istanbul - Almaty"
      >
        <defs>
          <radialGradient id="globeGradient" cx="40%" cy="30%">
            <stop offset="0%" stopColor="#25466b" />
            <stop offset="65%" stopColor="#10243e" />
            <stop offset="100%" stopColor="#07101f" />
          </radialGradient>

          <filter id="cityGlow">
            <feGaussianBlur stdDeviation="4" />
          </filter>

          <linearGradient id="journeyRoute">
            <stop offset="0%" stopColor="#ffffff" />
            <stop offset="100%" stopColor="#ff3038" />
          </linearGradient>
        </defs>

        <circle
          cx="300"
          cy="150"
          r="140"
          fill="url(#globeGradient)"
          stroke="#34516f"
          strokeWidth="1"
        />

        {[35, 75, 110].map((radius) => (
          <ellipse
            key={radius}
            cx="300"
            cy="150"
            rx={radius}
            ry="140"
            fill="none"
            stroke="#6b8bab"
            strokeOpacity="0.18"
          />
        ))}

        {[70, 110, 150, 190, 230].map((y) => (
          <ellipse
            key={y}
            cx="300"
            cy={y}
            rx={Math.sqrt(140 * 140 - (y - 150) ** 2)}
            ry="12"
            fill="none"
            stroke="#6b8bab"
            strokeOpacity="0.18"
          />
        ))}

        <path
          d="M220 108 Q300 20 380 96"
          fill="none"
          stroke="url(#journeyRoute)"
          strokeWidth="2.5"
          strokeDasharray="6 5"
        />

        <circle r="4" fill="#ffffff">
          <animateMotion
            dur="4s"
            repeatCount="indefinite"
            path="M220 108 Q300 20 380 96"
          />
        </circle>

        <circle
          cx="220"
          cy="108"
          r="12"
          fill="#ff3038"
          filter="url(#cityGlow)"
        />

        <circle cx="220" cy="108" r="5" fill="#ffffff" />

        <circle
          cx="380"
          cy="96"
          r="12"
          fill="#ff3038"
          filter="url(#cityGlow)"
        />

        <circle cx="380" cy="96" r="5" fill="#ff3038" />

        <text
          x="205"
          y="132"
          fill="#ffffff"
          fontSize="15"
          fontWeight="bold"
          textAnchor="end"
        >
          {t.hero.istanbul}
        </text>

        <text
          x="395"
          y="120"
          fill="#ff4b52"
          fontSize="15"
          fontWeight="bold"
        >
          {t.hero.almaty}
        </text>

        <text
          x="205"
          y="150"
          fill="#94a3b8"
          fontSize="12"
          textAnchor="end"
        >
          1978
        </text>

        <text
          x="395"
          y="138"
          fill="#94a3b8"
          fontSize="12"
        >
          2003
        </text>
      </svg>
    </div>
  );
}
