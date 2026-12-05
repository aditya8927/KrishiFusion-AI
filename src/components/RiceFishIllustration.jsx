/**
 * Lightweight inline SVG illustration depicting integrated Rice + Fish + Bund crop farming
 * for the Home page Hero section (zero external network weight, crisp on low-end smartphones).
 */
export default function RiceFishIllustration() {
  return (
    <svg
      viewBox="0 0 520 340"
      className="w-full h-auto rounded-2xl border border-green-200 bg-[#F0FDF4]"
      role="img"
      aria-label="Illustration of an integrated rice and fish farm showing green rice plants, water trench with swimming fish, and vegetable crops on raised bunds"
    >
      {/* Sky */}
      <rect width="520" height="115" fill="#EFF6FF" />
      {/* Sun */}
      <circle cx="445" cy="48" r="24" fill="#FDE047" />
      <circle cx="445" cy="48" r="32" fill="#FDE047" fillOpacity="0.25" />

      {/* Distant gentle hills */}
      <path d="M0 115 Q120 75 240 115 T520 115 L520 125 L0 125 Z" fill="#BBF7D0" />

      {/* Raised Earth Bund (Left & Top Edge with Vegetables / Trees) */}
      <rect x="0" y="115" width="520" height="225" fill="#DCFCE7" />
      <path d="M24 132 H496 L510 315 H14 Z" fill="#854D0E" fillOpacity="0.18" stroke="#78350F" strokeWidth="3" />

      {/* Paddy Cultivation Zone */}
      <rect x="40" y="148" width="290" height="148" rx="10" fill="#86EFAC" stroke="#166534" strokeWidth="2" />
      {/* Water shimmer lines in paddy */}
      <line x1="56" y1="185" x2="310" y2="185" stroke="#38BDF8" strokeWidth="2" strokeOpacity="0.6" />
      <line x1="56" y1="225" x2="310" y2="225" stroke="#38BDF8" strokeWidth="2" strokeOpacity="0.6" />
      <line x1="56" y1="265" x2="310" y2="265" stroke="#38BDF8" strokeWidth="2" strokeOpacity="0.6" />

      {/* Rice Stalk Clusters */}
      {[75, 130, 185, 240, 290].map((x) =>
        [176, 218, 260].map((y) => (
          <g key={`${x}-${y}`} transform={`translate(${x}, ${y})`}>
            <path d="M0 0 L-6 -20 M0 0 L0 -24 M0 0 L6 -19" stroke="#166534" strokeWidth="2.5" strokeLinecap="round" />
            <circle cx="-6" cy="-21" r="2" fill="#EAB308" />
            <circle cx="0" cy="-25" r="2" fill="#EAB308" />
            <circle cx="6" cy="-20" r="2" fill="#EAB308" />
          </g>
        ))
      )}

      {/* Fish Refuge Trench */}
      <rect x="346" y="148" width="134" height="148" rx="12" fill="#BAE6FD" stroke="#0284C7" strokeWidth="2.5" />
      {/* Water waves */}
      <path d="M362 175 Q378 168 394 175 T426 175 T458 175" fill="none" stroke="#0284C7" strokeWidth="1.5" strokeOpacity="0.5" />
      <path d="M362 272 Q378 265 394 272 T426 272 T458 272" fill="none" stroke="#0284C7" strokeWidth="1.5" strokeOpacity="0.5" />

      {/* Fish 1 */}
      <g transform="translate(398, 205)">
        <ellipse cx="0" cy="0" rx="18" ry="9" fill="#0369A1" />
        <polygon points="-16,0 -27,-8 -27,8" fill="#0369A1" />
        <circle cx="10" cy="-2" r="2" fill="#FFFFFF" />
      </g>
      {/* Fish 2 */}
      <g transform="translate(428, 242)">
        <ellipse cx="0" cy="0" rx="15" ry="7.5" fill="#0EA5E9" />
        <polygon points="14,0 24,-6 24,6" fill="#0EA5E9" />
        <circle cx="-8" cy="-2" r="1.8" fill="#FFFFFF" />
      </g>

      {/* Bund Marigold / Vegetable Plants */}
      {[65, 165, 265, 395].map((bx) => (
        <g key={bx} transform={`translate(${bx}, 130)`}>
          <rect x="-2" y="-12" width="4" height="14" fill="#15803D" />
          <circle cx="0" cy="-16" r="8" fill="#22C55E" />
          <circle cx="-4" cy="-18" r="3" fill="#FACC15" />
        </g>
      ))}

      {/* Labels */}
      <rect x="52" y="298" width="150" height="26" rx="6" fill="#FFFFFF" stroke="#166534" strokeWidth="1" />
      <text x="127" y="315" textAnchor="middle" fontSize="12" fontWeight="600" fill="#166534">
        Rice Paddy (85%)
      </text>

      <rect x="342" y="298" width="142" height="26" rx="6" fill="#FFFFFF" stroke="#0369A1" strokeWidth="1" />
      <text x="413" y="315" textAnchor="middle" fontSize="12" fontWeight="600" fill="#0369A1">
        Fish Trench (15%)
      </text>
    </svg>
  );
}
