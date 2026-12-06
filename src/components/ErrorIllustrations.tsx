// Bespoke animated cartoon SVG illustrations for 404, Offline, and Error screens
// Designed to sit directly on the warm #FAF8F5 canvas without any card box.

export function LostCatAnimation() {
  return (
    <svg
      viewBox="0 0 220 170"
      className="w-48 h-36 sm:w-56 sm:h-44 mx-auto mb-3 select-none overflow-visible"
      aria-hidden="true"
    >
      {/* Ground shadow */}
      <ellipse cx="105" cy="152" rx="54" ry="8" fill="#E7E0D3" className="anim-shadow" />

      {/* Floating question marks */}
      <text
        x="42"
        y="46"
        fontSize="20"
        fontWeight="700"
        fill="#D94F3D"
        className="anim-float-q1"
      >
        ?
      </text>
      <text
        x="164"
        y="36"
        fontSize="16"
        fontWeight="700"
        fill="#2B3A67"
        className="anim-float-q2"
      >
        ？
      </text>

      {/* Main Cat Group */}
      <g className="anim-bob">
        {/* Wagging tail */}
        <path
          d="M142 126 C168 122, 174 96, 160 86"
          fill="none"
          stroke="#F59E0B"
          strokeWidth="10"
          strokeLinecap="round"
          className="anim-tail"
          style={{ transformOrigin: '142px 126px' }}
        />

        {/* Body */}
        <ellipse cx="104" cy="118" rx="40" ry="32" fill="#FDE68A" stroke="#1E293B" strokeWidth="3" />
        {/* Belly patch */}
        <ellipse cx="104" cy="124" rx="22" ry="18" fill="#FFFBEB" />

        {/* Collar + Japanese Bell */}
        <path d="M74 96 Q104 108 134 96" fill="none" stroke="#D94F3D" strokeWidth="6" strokeLinecap="round" />
        <circle cx="104" cy="105" r="6" fill="#FBBF24" stroke="#1E293B" strokeWidth="2" />

        {/* Head */}
        <g>
          {/* Ears */}
          <path d="M72 64 L64 36 L90 52 Z" fill="#FDE68A" stroke="#1E293B" strokeWidth="3" strokeLinejoin="round" />
          <path d="M73 59 L69 44 L83 53 Z" fill="#FCA5A5" />
          <path d="M136 64 L144 36 L118 52 Z" fill="#FDE68A" stroke="#1E293B" strokeWidth="3" strokeLinejoin="round" />
          <path d="M135 59 L139 44 L125 53 Z" fill="#FCA5A5" />

          {/* Face circle */}
          <ellipse cx="104" cy="74" rx="38" ry="30" fill="#FDE68A" stroke="#1E293B" strokeWidth="3" />

          {/* Forehead stripes */}
          <path d="M98 46 L98 55 M104 45 L104 56 M110 46 L110 55" stroke="#D97706" strokeWidth="2.5" strokeLinecap="round" />

          {/* Eyes (blinking) */}
          <g className="anim-blink" style={{ transformOrigin: '104px 72px' }}>
            <circle cx="89" cy="72" r="4.2" fill="#1E293B" />
            <circle cx="90.5" cy="70.5" r="1.4" fill="#FFFFFF" />
            <circle cx="119" cy="72" r="4.2" fill="#1E293B" />
            <circle cx="120.5" cy="70.5" r="1.4" fill="#FFFFFF" />
          </g>

          {/* Blush */}
          <ellipse cx="78" cy="80" rx="5.5" ry="3" fill="#FCA5A5" opacity="0.7" />
          <ellipse cx="130" cy="80" rx="5.5" ry="3" fill="#FCA5A5" opacity="0.7" />

          {/* Nose & Mouth */}
          <polygon points="101,78 107,78 104,82" fill="#D94F3D" />
          <path d="M97 85 Q104 90 111 85" fill="none" stroke="#1E293B" strokeWidth="2.2" strokeLinecap="round" />
        </g>

        {/* Paws */}
        <ellipse cx="82" cy="144" rx="10" ry="7" fill="#FFFBEB" stroke="#1E293B" strokeWidth="2.5" />
        <ellipse cx="126" cy="144" rx="10" ry="7" fill="#FFFBEB" stroke="#1E293B" strokeWidth="2.5" />

        {/* Magnifying glass sweeping */}
        <g className="anim-search" style={{ transformOrigin: '132px 112px' }}>
          <line x1="138" y1="116" x2="156" y2="132" stroke="#2B3A67" strokeWidth="6" strokeLinecap="round" />
          <circle cx="152" cy="100" r="18" fill="#E0E7FF" fillOpacity="0.65" stroke="#2B3A67" strokeWidth="4" />
          <path d="M144 93 A10 10 0 0 1 156 90" fill="none" stroke="#FFFFFF" strokeWidth="2.5" strokeLinecap="round" />
        </g>
      </g>
    </svg>
  )
}

export function OfflineCloudAnimation() {
  return (
    <svg
      viewBox="0 0 220 170"
      className="w-48 h-36 sm:w-56 sm:h-44 mx-auto mb-3 select-none overflow-visible"
      aria-hidden="true"
    >
      {/* Ground shadow */}
      <ellipse cx="110" cy="152" rx="52" ry="7" fill="#E7E0D3" className="anim-shadow" />

      {/* Pulsing Wi-Fi arcs above cloud */}
      <g fill="none" strokeLinecap="round" strokeWidth="3.5">
        <path
          d="M90 38 Q110 22 130 38"
          stroke="#CBD5E1"
          className="anim-wifi-3"
        />
        <path
          d="M97 48 Q110 37 123 48"
          stroke="#94A3B8"
          className="anim-wifi-2"
        />
        <circle cx="110" cy="56" r="3.5" fill="#D94F3D" className="anim-wifi-1" />
      </g>

      {/* Floating Zzz */}
      <text x="158" y="66" fontSize="14" fontWeight="700" fill="#64748B" className="anim-zzz-1">
        z
      </text>
      <text x="170" y="50" fontSize="18" fontWeight="700" fill="#94A3B8" className="anim-zzz-2">
        Z
      </text>

      {/* Sleepy Cartoon Cloud */}
      <g className="anim-bob-slow">
        <path
          d="M66 126 H156 A22 22 0 0 0 158 82 A28 28 0 0 0 106 68 A24 24 0 0 0 64 84 A21 21 0 0 0 66 126 Z"
          fill="#FFFFFF"
          stroke="#1E293B"
          strokeWidth="3"
          strokeLinejoin="round"
        />

        {/* Sleepy closed eyes */}
        <path d="M86 100 Q92 106 98 100" fill="none" stroke="#1E293B" strokeWidth="2.8" strokeLinecap="round" />
        <path d="M122 100 Q128 106 134 100" fill="none" stroke="#1E293B" strokeWidth="2.8" strokeLinecap="round" />

        {/* Cute blush */}
        <ellipse cx="82" cy="108" rx="6" ry="3.2" fill="#FCA5A5" opacity="0.65" />
        <ellipse cx="138" cy="108" rx="6" ry="3.2" fill="#FCA5A5" opacity="0.65" />

        {/* Tiny sleepy 'o' mouth */}
        <circle cx="110" cy="110" r="4" fill="#FCA5A5" stroke="#1E293B" strokeWidth="2" />

        {/* Little dangling plug */}
        <path d="M110 126 C110 138, 124 136, 130 142" fill="none" stroke="#64748B" strokeWidth="2.5" strokeLinecap="round" strokeDasharray="4 4" />
      </g>
    </svg>
  )
}

export function ErrorBotAnimation() {
  return (
    <svg
      viewBox="0 0 220 170"
      className="w-48 h-36 sm:w-56 sm:h-44 mx-auto mb-3 select-none overflow-visible"
      aria-hidden="true"
    >
      {/* Ground shadow */}
      <ellipse cx="110" cy="154" rx="48" ry="7" fill="#E7E0D3" className="anim-shadow" />

      {/* Spinning background gear */}
      <g className="anim-spin-slow" style={{ transformOrigin: '162px 58px' }}>
        <circle cx="162" cy="58" r="14" fill="#FDE68A" stroke="#D97706" strokeWidth="3" strokeDasharray="6 4" />
        <circle cx="162" cy="58" r="5" fill="#FAF8F5" stroke="#D97706" strokeWidth="2.5" />
      </g>

      {/* Little spark */}
      <path
        d="M52 54 L60 46 L57 58 L65 52"
        fill="none"
        stroke="#D94F3D"
        strokeWidth="3"
        strokeLinecap="round"
        strokeLinejoin="round"
        className="anim-spark"
      />

      {/* Cute Cartoon Robot */}
      <g className="anim-wobble" style={{ transformOrigin: '110px 130px' }}>
        {/* Antenna */}
        <line x1="110" y1="38" x2="110" y2="54" stroke="#1E293B" strokeWidth="3" strokeLinecap="round" />
        <circle cx="110" cy="34" r="6" fill="#D94F3D" stroke="#1E293B" strokeWidth="2.5" className="anim-spark" />

        {/* Head */}
        <rect x="70" y="54" width="80" height="58" rx="18" fill="#E0E7FF" stroke="#1E293B" strokeWidth="3" />
        {/* Screen face */}
        <rect x="80" y="64" width="60" height="38" rx="10" fill="#2B3A67" />

        {/* X_X dizzy eyes */}
        <g stroke="#FDE68A" strokeWidth="2.8" strokeLinecap="round">
          <path d="M91 76 L99 84 M99 76 L91 84" />
          <path d="M121 76 L129 84 M129 76 L121 84" />
        </g>
        {/* Wavy mouth */}
        <path d="M98 93 Q104 89 110 93 Q116 97 122 93" fill="none" stroke="#FCA5A5" strokeWidth="2.5" strokeLinecap="round" />

        {/* Body */}
        <rect x="82" y="116" width="56" height="28" rx="10" fill="#FFFFFF" stroke="#1E293B" strokeWidth="3" />
        <circle cx="110" cy="130" r="6" fill="#D94F3D" opacity="0.85" />

        {/* Arms */}
        <path d="M82 124 L64 114" stroke="#1E293B" strokeWidth="4" strokeLinecap="round" />
        <path d="M138 124 L156 132" stroke="#1E293B" strokeWidth="4" strokeLinecap="round" />
      </g>
    </svg>
  )
}
