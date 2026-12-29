/** The finished thing: a red binder with the papers in it and the pocket card in front. */
export function BinderPicture() {
  const ink = '#1F1B1A';
  const line = '#D9CFC0';
  return (
    <svg viewBox="0 0 360 280" className="h-auto w-full" aria-hidden>
      <ellipse cx="184" cy="260" rx="150" ry="9" fill="#EDE4D6" />
      {/* papers */}
      <g transform="rotate(5 220 130)">
        <rect x="122" y="22" width="156" height="200" rx="4" fill="#fff" stroke={line} />
        <rect x="278" y="52" width="13" height="34" rx="3" fill="#BE8A3E" />
      </g>
      <g transform="rotate(1.5 200 130)">
        <rect x="110" y="16" width="160" height="206" rx="4" fill="#fff" stroke={line} />
        <rect x="270" y="100" width="13" height="34" rx="3" fill="#3B5B4B" />
        <path d="M128 36h84M128 48h118" stroke={ink} strokeWidth="4" strokeLinecap="round" />
      </g>
      {/* binder */}
      <rect x="70" y="62" width="196" height="196" rx="9" fill="#A52B22" />
      <rect x="82" y="62" width="184" height="196" rx="9" fill="#C8362B" />
      <path d="M100 62v196" stroke="#A52B22" strokeWidth="2" />
      {[98, 160, 222].map((y) => (
        <path key={y} d={`M62 ${y}h26`} stroke={ink} strokeWidth="6" strokeLinecap="round" />
      ))}
      {/* label: a home */}
      <rect x="126" y="92" width="112" height="86" rx="5" fill="#FBF7F1" />
      <path
        d="M154 140l28-24 28 24M161 135v28h42v-28M176 163v-16h12v16"
        fill="none"
        stroke={ink}
        strokeWidth="4"
        strokeLinejoin="round"
        strokeLinecap="round"
      />
      {/* pocket card */}
      <g transform="rotate(-7 280 220)">
        <rect
          x="222"
          y="184"
          width="118"
          height="72"
          rx="7"
          fill="#fff"
          stroke={ink}
          strokeWidth="2.5"
        />
        <circle cx="244" cy="208" r="9" fill="none" stroke="#C8362B" strokeWidth="4" />
        <path
          d="M264 204h58M264 216h40M236 236h86"
          stroke={line}
          strokeWidth="5"
          strokeLinecap="round"
        />
      </g>
    </svg>
  );
}
