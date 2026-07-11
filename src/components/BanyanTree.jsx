// A CSS/SVG placeholder for the great Banyan Tree — stands in for the
// pre-rendered 3D video loop described in brief §9/§15 until Phase 4.
// Kept as its own component so swapping in the real <video> background
// later only touches this one file.
export default function BanyanTree({ className = '' }) {
  return (
    <svg
      viewBox="0 0 1000 700"
      className={className}
      preserveAspectRatio="xMidYMax slice"
      aria-hidden="true"
    >
      <defs>
        <radialGradient id="canopyGlow" cx="50%" cy="35%" r="65%">
          <stop offset="0%" stopColor="#2f7a5f" />
          <stop offset="60%" stopColor="#1F5C4A" />
          <stop offset="100%" stopColor="#123326" />
        </radialGradient>
        <linearGradient id="trunkGrad" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#2a1a10" />
          <stop offset="100%" stopColor="#0f0a06" />
        </linearGradient>
      </defs>

      {/* canopy layers */}
      <ellipse cx="500" cy="230" rx="430" ry="200" fill="url(#canopyGlow)" opacity="0.95" />
      <ellipse cx="330" cy="190" rx="230" ry="140" fill="#1F5C4A" opacity="0.85" />
      <ellipse cx="680" cy="200" rx="240" ry="150" fill="#194d3e" opacity="0.85" />
      <ellipse cx="500" cy="150" rx="260" ry="120" fill="#28674f" opacity="0.8" />

      {/* trunk */}
      <path
        d="M440,700 C430,560 450,480 470,420 C480,390 470,360 460,330
           C500,350 520,390 500,430 C540,400 545,360 530,330
           C560,360 555,410 530,440 C560,430 580,400 585,370
           C610,410 600,460 560,490 C590,560 580,650 570,700 Z"
        fill="url(#trunkGrad)"
      />

      {/* hanging aerial roots (signature banyan detail) */}
      {[180, 260, 340, 640, 720, 800].map((x, i) => (
        <path
          key={x}
          d={`M${x},260 C${x - 10},350 ${x + 10},430 ${x},${520 + (i % 3) * 30}`}
          stroke="#0f0a06"
          strokeWidth={i % 2 === 0 ? 4 : 3}
          fill="none"
          opacity="0.7"
        />
      ))}

      {/* ground roots / stepping-stone base (brief §9) */}
      <path
        d="M300,700 C380,660 460,680 500,700 C540,680 620,660 700,700"
        stroke="#0f0a06"
        strokeWidth="6"
        fill="none"
        opacity="0.6"
      />
    </svg>
  );
}
