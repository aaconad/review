import React from 'react'

interface WhuLogoProps {
  className?: string
}

/**
 * 武汉大学「珞珈智绘 · LuojiaViz」专属矢量徽标
 * 融合老斋舍琉璃碧瓦飞檐、珞珈山峦、武大樱花五瓣星与数智曲线
 */
export const WhuLogo: React.FC<WhuLogoProps> = ({ className = 'w-10 h-10' }) => {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 128 128"
      fill="none"
      className={className}
      aria-label="珞珈智绘 WHU Logo"
    >
      <defs>
        <linearGradient id="whuBgInline" x1="10" y1="8" x2="118" y2="120" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#0F2B5B" />
          <stop offset="55%" stopColor="#1E3A8A" />
          <stop offset="100%" stopColor="#115E59" />
        </linearGradient>
        <linearGradient id="whuRoofInline" x1="24" y1="42" x2="104" y2="86" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#FDE68A" />
          <stop offset="55%" stopColor="#F59E0B" />
          <stop offset="100%" stopColor="#D97706" />
        </linearGradient>
        <linearGradient id="sakuraInline" x1="84" y1="16" x2="114" y2="46" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#FBCFE8" />
          <stop offset="100%" stopColor="#FB7185" />
        </linearGradient>
      </defs>
      <rect x="4" y="4" width="120" height="120" rx="28" fill="url(#whuBgInline)" />
      <rect x="9" y="9" width="110" height="110" rx="23" stroke="#93C5FD" strokeOpacity="0.3" strokeWidth="1.5" />
      <path d="M20 96 C38 82, 54 106, 74 88 S102 80, 110 92" stroke="#38BDF8" strokeOpacity="0.38" strokeWidth="2" strokeLinecap="round" />
      <path d="M16 98 L40 70 L62 84 L86 64 L112 98 Z" fill="#0F172A" fillOpacity="0.38" />
      <path d="M22 64 C38 56, 52 46, 64 36 C76 46, 90 56, 106 64 L98 69 C85 63, 74 56, 64 48 C54 56, 43 63, 30 69 Z" fill="url(#whuRoofInline)" />
      <path d="M30 73 C44 68, 55 62, 64 56 C73 62, 84 68, 98 73 L93 77 C81 73, 72 68, 64 63 C56 68, 47 73, 35 77 Z" fill="#5EEAD4" fillOpacity="0.92" />
      <rect x="38" y="78" width="52" height="22" rx="3" fill="#F8FAFC" fillOpacity="0.94" />
      <path d="M56 100 V88 A8 8 0 0 1 72 88 V100 Z" fill="#1E3A8A" />
      <rect x="44" y="83" width="6" height="12" rx="2" fill="#1E3A8A" fillOpacity="0.82" />
      <rect x="78" y="83" width="6" height="12" rx="2" fill="#1E3A8A" fillOpacity="0.82" />
      <g transform="translate(96, 30)">
        <circle cx="0" cy="-8" r="4.5" fill="url(#sakuraInline)" />
        <circle cx="7.6" cy="-2.5" r="4.5" fill="url(#sakuraInline)" />
        <circle cx="4.7" cy="6.5" r="4.5" fill="url(#sakuraInline)" />
        <circle cx="-4.7" cy="6.5" r="4.5" fill="url(#sakuraInline)" />
        <circle cx="-7.6" cy="-2.5" r="4.5" fill="url(#sakuraInline)" />
        <circle cx="0" cy="0" r="2.6" fill="#FEF08A" />
      </g>
      <text x="64" y="114" textAnchor="middle" fontFamily="ui-monospace, SFMono-Regular, Menlo, monospace" fontSize="11" fontWeight="800" letterSpacing="2.2" fill="#E0F2FE">
        WHU
      </text>
    </svg>
  )
}
