export function TerrainFallback() {
  const ridges = [
    "M-20 140 C80 96, 150 64, 240 108 C320 148, 390 78, 520 118",
    "M-20 182 C85 132, 165 92, 248 142 C330 186, 405 112, 520 156",
    "M-20 226 C92 172, 178 134, 254 178 C334 224, 412 150, 520 198",
    "M-20 272 C100 216, 186 178, 260 222 C338 264, 418 192, 520 242",
    "M-20 318 C108 260, 194 224, 266 266 C342 306, 424 236, 520 286",
    "M-20 364 C116 306, 202 272, 274 312 C348 348, 430 284, 520 332",
    "M-20 410 C124 352, 212 322, 282 358 C354 390, 438 334, 520 380",
  ];

  const signalSlopes = [
    "M148 104 C182 88, 216 104, 242 132",
    "M158 148 C192 130, 224 148, 248 174",
    "M358 118 C392 98, 430 108, 464 134",
  ];

  const raindrops = [
    [94, 46],
    [142, 32],
    [198, 56],
    [264, 38],
    [328, 54],
    [388, 34],
    [436, 62],
    [118, 86],
    [224, 92],
    [352, 82],
    [412, 98],
  ];

  return (
    <svg
      viewBox="0 0 500 440"
      role="img"
      aria-label="Static topographic contour map of steep hill ridges with highlighted slope-risk zones and rain lines."
      className="h-full w-full"
    >
      {/* Subtle valley fill */}
      <path
        d="M0 160 C110 92, 185 110, 250 156 C320 202, 390 120, 500 164 L500 440 L0 440 Z"
        fill="var(--moss)"
        opacity="0.09"
      />

      {/* Elevation contours */}
      <g
        fill="none"
        stroke="var(--contour)"
        strokeWidth="1.15"
        vectorEffect="non-scaling-stroke"
      >
        {ridges.map((d, index) => (
          <path
            key={d}
            d={d}
            opacity={0.42 + index * 0.06}
          />
        ))}
      </g>

      {/* Steep high-exposure ridge segments in signal */}
      <g
        fill="none"
        stroke="var(--signal)"
        strokeWidth="2.2"
        strokeLinecap="round"
        opacity="0.88"
      >
        {signalSlopes.map((d) => (
          <path key={d} d={d} />
        ))}
      </g>

      {/* Static rain streaks */}
      <g
        stroke="var(--moss)"
        strokeWidth="1"
        strokeLinecap="round"
        opacity="0.45"
      >
        {raindrops.map(([x, y]) => (
          <line key={`${x}-${y}`} x1={x} y1={y} x2={x - 7} y2={y + 20} />
        ))}
      </g>

      <g fill="var(--signal)">
        <circle cx="195" cy="112" r="3" />
        <circle cx="408" cy="110" r="3" />
      </g>
    </svg>
  );
}
