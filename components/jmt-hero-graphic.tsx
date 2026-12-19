export function JmtHeroGraphic() {
  return (
    <div className="jmt-visual-placeholder jmt-hero-art" role="img" aria-label="Abstract illustration of connected academic disciplines and learning progress">
      <svg viewBox="0 0 640 360" aria-hidden="true" focusable="false">
        <defs>
          <pattern id="jmt-grid" width="32" height="32" patternUnits="userSpaceOnUse">
            <path d="M32 0H0V32" fill="none" stroke="#dbe7df" strokeOpacity=".08" strokeWidth="1"/>
          </pattern>
          <linearGradient id="jmt-core" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0" stopColor="#f7f3e9"/>
            <stop offset="1" stopColor="#dce9df"/>
          </linearGradient>
        </defs>
        <rect width="640" height="360" fill="#10263c"/>
        <rect width="640" height="360" fill="url(#jmt-grid)"/>
        <g fill="none" stroke="#dce8e0" strokeOpacity=".2">
          <ellipse cx="320" cy="174" rx="238" ry="116" strokeWidth="1.2"/>
          <ellipse cx="320" cy="174" rx="170" ry="84" strokeWidth="1" transform="rotate(-28 320 174)"/>
          <ellipse cx="320" cy="174" rx="170" ry="84" strokeWidth="1" transform="rotate(28 320 174)"/>
        </g>
        <g fill="none" stroke="#8fb9a8" strokeWidth="1.5" strokeOpacity=".8">
          <path d="M320 174 128 104 182 278 458 278 512 104 320 174"/>
          <path d="M128 104 320 174 512 104"/>
          <path d="M182 278 320 174 458 278"/>
        </g>
        <g>
          <circle cx="320" cy="174" r="66" fill="url(#jmt-core)"/>
          <circle cx="320" cy="174" r="56" fill="none" stroke="#147a68" strokeWidth="1.5" strokeOpacity=".65"/>
          <path d="M292 151h56M292 161h40M292 171h48" stroke="#147a68" strokeWidth="3" strokeLinecap="round" opacity=".8"/>
          <text x="320" y="203" fill="#10263c" fontSize="25" fontWeight="700" textAnchor="middle" letterSpacing="1">JMT</text>
        </g>
        <g>
          <circle cx="128" cy="104" r="30" fill="#147a68" stroke="#cde0d4" strokeWidth="2"/>
          <circle cx="512" cy="104" r="30" fill="#f1e6d5" stroke="#d8b48b" strokeWidth="2"/>
          <circle cx="182" cy="278" r="30" fill="#f1e6d5" stroke="#d8b48b" strokeWidth="2"/>
          <circle cx="458" cy="278" r="30" fill="#147a68" stroke="#cde0d4" strokeWidth="2"/>
          <circle cx="320" cy="54" r="8" fill="#c28a52"/>
          <circle cx="320" cy="294" r="8" fill="#c28a52"/>
        </g>
        <g fill="#f8f5ed" fontSize="10" fontWeight="700" letterSpacing="1.4" textAnchor="middle">
          <text x="128" y="108">SCIENCE</text>
          <text x="512" y="108" fill="#10263c">LANGUAGE</text>
          <text x="182" y="282" fill="#10263c">MATHS</text>
          <text x="458" y="282">HUMANITIES</text>
        </g>
        <g fill="#d8e6dd" fontSize="9" letterSpacing="2" textAnchor="middle" opacity=".8">
          <text x="320" y="24">CURIOSITY · UNDERSTANDING · PRACTICE</text>
          <text x="320" y="340">A CONNECTED LEARNING EXPERIENCE</text>
        </g>
        <g fill="#d8b48b">
          <circle cx="84" cy="208" r="3"/><circle cx="554" cy="220" r="3"/>
          <circle cx="244" cy="48" r="2.5"/><circle cx="397" cy="310" r="2.5"/>
          <circle cx="585" cy="56" r="2"/><circle cx="58" cy="306" r="2"/>
        </g>
      </svg>
      <span>JMT</span>
      <b>LEARNING · REASONING · PROGRESS</b>
    </div>
  );
}
