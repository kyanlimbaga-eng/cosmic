const diskRings = Array.from({ length: 21 }, (_, index) => ({
  radius: 157 + index * 25,
  depth: 16 + index * 2.3,
  opacity: (1 - index / 23) * (index % 3 === 0 ? 0.6 : 0.3),
}))

const nearSide = 'M 8 203 C 205 233 439 241 590 209 C 649 195 801 193 858 181 C 1036 142 1239 128 1432 153'

function BlackHole() {
  return (
    <svg className="space-black-hole" viewBox="0 0 1440 396" focusable="false">
      <defs>
        <radialGradient id="space-lens-atmosphere">
          <stop stopColor="#b794ff" stopOpacity=".75" />
          <stop offset=".32" stopColor="#8138f2" stopOpacity=".57" />
          <stop offset=".67" stopColor="#5524a9" stopOpacity=".28" />
          <stop offset="1" stopColor="#401696" stopOpacity="0" />
        </radialGradient>
        <radialGradient id="space-lens-plane">
          <stop stopColor="#f1deff" />
          <stop offset=".27" stopColor="#b478ff" stopOpacity=".82" />
          <stop offset=".6" stopColor="#743cff" stopOpacity=".27" />
          <stop offset="1" stopColor="#7042f8" stopOpacity="0" />
        </radialGradient>
        <linearGradient id="space-lens-beam" x1="0" x2="1440" gradientUnits="userSpaceOnUse">
          <stop stopColor="#7042f8" stopOpacity="0" />
          <stop offset=".18" stopColor="#8d50ff" stopOpacity=".45" />
          <stop offset=".39" stopColor="#d6adff" stopOpacity=".94" />
          <stop offset=".54" stopColor="#f9efff" />
          <stop offset=".67" stopColor="#c793ff" stopOpacity=".87" />
          <stop offset=".87" stopColor="#8d50ff" stopOpacity=".43" />
          <stop offset="1" stopColor="#7042f8" stopOpacity="0" />
        </linearGradient>
        <linearGradient id="space-lens-rim" x1="0" x2=".6" y1="0" y2="1">
          <stop stopColor="#7042f8" stopOpacity=".2" />
          <stop offset=".52" stopColor="#a25dff" />
          <stop offset=".8" stopColor="#edceff" />
          <stop offset="1" stopColor="#7042f8" stopOpacity=".2" />
        </linearGradient>
        <radialGradient id="space-lens-shadow" cx=".45" cy=".44" r=".6">
          <stop offset=".8" stopColor="#010005" />
          <stop offset="1" stopColor="#140725" />
        </radialGradient>
        <filter id="space-lens-glow" filterUnits="userSpaceOnUse" x="-30" y="105" width="1500" height="200">
          <feGaussianBlur stdDeviation="7" />
        </filter>
        <filter id="space-lens-halo" x="-35%" y="-35%" width="170%" height="170%">
          <feGaussianBlur stdDeviation="14" />
        </filter>
      </defs>

      <g className="space-lens-bloom">
        <ellipse cx="720" cy="159" rx="714" ry="198" fill="url(#space-lens-atmosphere)" />
        <ellipse cx="720" cy="177" rx="717" ry="55" fill="url(#space-lens-plane)" />
        <path d="M 0 177 H 1440" stroke="url(#space-lens-beam)" strokeWidth="10" opacity=".62" filter="url(#space-lens-glow)" />
      </g>
      <path d="M 0 177 H 1440" fill="none" stroke="url(#space-lens-beam)" opacity=".52" />

      <g transform="rotate(-4 720 180)" fill="none">
        <ellipse cx="720" cy="180" rx="697" ry="61" fill="url(#space-lens-plane)" opacity=".65" />
        {diskRings.map(({ radius, depth, opacity }) => (
          <ellipse
            key={radius}
            cx="720"
            cy="180"
            rx={radius}
            ry={depth}
            stroke="url(#space-lens-beam)"
            strokeWidth={radius < 265 ? 1.2 : 0.7}
            opacity={opacity}
          />
        ))}
        <ellipse className="space-lens-current" cx="720" cy="180" rx="370" ry="37" pathLength="1000" stroke="url(#space-lens-beam)" strokeWidth="2" strokeDasharray="85 240 115 560" />
        <ellipse className="space-lens-current space-lens-current-outer" cx="720" cy="180" rx="595" ry="55" pathLength="1000" stroke="url(#space-lens-beam)" strokeWidth="1.3" strokeDasharray="125 310 70 495" />
      </g>

      <ellipse cx="720" cy="137" rx="132" ry="124" fill="none" stroke="#9d5fff" strokeWidth="20" opacity=".85" filter="url(#space-lens-halo)" />
      <ellipse cx="720" cy="137" rx="129" ry="122" fill="url(#space-lens-shadow)" />
      <ellipse cx="720" cy="137" rx="130" ry="123" fill="none" stroke="url(#space-lens-rim)" strokeWidth="2.5" opacity=".9" />
      <path d="M 592 158 C 609 222 658 259 720 260 C 775 260 826 231 847 172" fill="none" stroke="#b978ff" strokeWidth="11" opacity=".74" filter="url(#space-lens-glow)" />
      <path d="M 592 158 C 609 222 658 259 720 260 C 775 260 826 231 847 172" fill="none" stroke="url(#space-lens-rim)" strokeWidth="2" />

      <g fill="none" stroke="url(#space-lens-beam)">
        <path d={nearSide} strokeWidth="18" opacity=".75" filter="url(#space-lens-glow)" />
        <path d={nearSide} strokeWidth="2" opacity=".93" />
        <path d="M 52 211 C 277 244 463 251 619 215 C 695 199 784 204 872 188 C 1032 150 1226 134 1388 158" strokeWidth="1.2" opacity=".6" />
        <path d="M 29 218 C 246 255 481 258 638 221 C 690 209 788 211 880 194 C 1053 157 1237 141 1410 168" strokeWidth=".9" opacity=".38" />
        <path className="space-lens-current" d={nearSide} pathLength="1000" strokeWidth="3.3" strokeDasharray="64 256 106 574" />
      </g>
    </svg>
  )
}

export default function SpaceBackdrop() {
  return (
    <div className="space-backdrop" aria-hidden="true">
      <BlackHole />
    </div>
  )
}
