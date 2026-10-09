import { useState, useRef, useEffect } from 'react'
import { Code2, Film } from 'lucide-react'

interface SplitAvatarProps {
  activeHover: 'none' | 'storyteller' | 'techie'
  onHoverChange: (side: 'none' | 'storyteller' | 'techie') => void
  onSelectSide: (side: 'storyteller' | 'techie') => void
}

export const SplitAvatar: React.FC<SplitAvatarProps> = ({
  activeHover,
  onHoverChange,
  onSelectSide,
}) => {
  const containerRef = useRef<HTMLDivElement>(null)
  const [splitPos, setSplitPos] = useState(50) // percentage 0 - 100
  const [isHovered, setIsHovered] = useState(false)

  // Track cursor movement across the circular portrait
  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!containerRef.current) return
    const rect = containerRef.current.getBoundingClientRect()
    const x = e.clientX - rect.left

    const percent = Math.max(15, Math.min(85, (x / rect.width) * 100))
    setSplitPos(percent)

    if (percent < 45) {
      onHoverChange('techie')
    } else if (percent > 55) {
      onHoverChange('storyteller')
    } else {
      onHoverChange('none')
    }
  }

  const handleMouseLeave = () => {
    setIsHovered(false)
    setSplitPos(50)
    onHoverChange('none')
  }

  const handleMouseEnter = () => {
    setIsHovered(true)
  }

  // Synchronize when outer column is hovered
  useEffect(() => {
    if (activeHover === 'storyteller') {
      setSplitPos(70)
    } else if (activeHover === 'techie') {
      setSplitPos(30)
    } else if (!isHovered) {
      setSplitPos(50)
    }
  }, [activeHover, isHovered])

  return (
    <div className="relative flex flex-col items-center">
      {/* Outer Decorative Ring Frame */}
      <div className="relative p-1.5 rounded-full bg-gradient-to-tr from-palette-hunter via-palette-teal to-palette-celadon shadow-2xl shadow-palette-carbon/80 transition-transform duration-500 hover:scale-[1.02]">
        {/* Glow Halo */}
        <div
          className="absolute -inset-1 rounded-full blur-xl opacity-40 transition-opacity duration-300 pointer-events-none"
          style={{
            background:
              splitPos > 50
                ? 'radial-gradient(circle, rgba(161,204,165,0.4) 0%, rgba(65,93,67,0.1) 70%)'
                : 'radial-gradient(circle, rgba(112,151,117,0.4) 0%, rgba(17,29,19,0.3) 70%)',
          }}
        />

        {/* Circular Avatar Container */}
        <div
          ref={containerRef}
          onMouseMove={handleMouseMove}
          onMouseEnter={handleMouseEnter}
          onMouseLeave={handleMouseLeave}
          className="relative w-64 h-64 sm:w-80 sm:h-80 md:w-96 md:h-96 rounded-full overflow-hidden cursor-ew-resize select-none bg-palette-carbon border-2 border-palette-border"
        >
          {/* ========================================================= */}
          {/* LEFT HALF: THE STORY-TELLER (Real Photo + Creative Layer) */}
          {/* ========================================================= */}
          <div
            className="absolute inset-0 transition-opacity duration-150"
            style={{
              clipPath: `polygon(0 0, ${splitPos}% 0, ${splitPos}% 100%, 0 100%)`,
            }}
          >
            {/* The Real Portrait - Storyteller Grading */}
            <img
              src="/profile.jpg"
              alt="Shuvronil - The Story-Teller"
              className="w-full h-full object-cover object-[50%_15%] scale-125 transition-transform duration-500"
              style={{
                filter: 'contrast(1.08) saturate(1.2) brightness(1.02)',
              }}
            />

            {/* Watercolor & Brushstroke Artistic Overlay (Adham Dannaway reference) */}
            <svg
              className="absolute inset-0 w-full h-full pointer-events-none mix-blend-color-dodge opacity-70"
              viewBox="0 0 400 400"
            >
              <defs>
                <linearGradient id="brushGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stopColor="#a1cca5" stopOpacity="0.8" />
                  <stop offset="50%" stopColor="#8fb996" stopOpacity="0.7" />
                  <stop offset="100%" stopColor="#709775" stopOpacity="0.5" />
                </linearGradient>
              </defs>
              {/* Dynamic artistic brush swooshes on left face/cheek */}
              <path
                d="M60 120 C100 80, 160 90, 180 140 C150 170, 90 190, 70 140 Z"
                fill="url(#brushGrad)"
                opacity="0.5"
              />
              <path
                d="M80 160 C120 130, 170 150, 190 200 C150 230, 110 220, 80 180 Z"
                fill="#a1cca5"
                opacity="0.35"
              />
              <path
                d="M90 220 C130 200, 180 230, 195 280 C160 300, 120 280, 90 240 Z"
                fill="#8fb996"
                opacity="0.4"
              />
            </svg>

            {/* Camera Viewfinder HUD Overlay */}
            <div className="absolute inset-0 pointer-events-none flex flex-col justify-between p-6 text-[10px] font-mono text-palette-celadon/90">
              <div className="flex items-center justify-between">
                <span className="flex items-center gap-1.5 px-2 py-0.5 rounded bg-palette-carbon/80 border border-palette-hunter text-palette-celadon">
                  <span className="w-2 h-2 rounded-full bg-rose-500 animate-pulse" />
                  REC 4K
                </span>
                <span className="px-2 py-0.5 rounded bg-palette-carbon/80 border border-palette-hunter text-palette-teal">
                  24 FPS
                </span>
              </div>

              {/* Viewfinder Center Box */}
              <div className="self-center w-20 h-20 border border-palette-celadon/40 rounded-lg flex items-center justify-center relative">
                <div className="w-2 h-2 border-t-2 border-l-2 border-palette-celadon" />
                <span className="text-[9px] text-palette-celadon/80 font-mono mt-10">AF-LOCK</span>
              </div>

              <div className="flex justify-between items-end text-[10px] text-palette-celadon/80">
                <span className="bg-palette-carbon/80 px-2 py-0.5 rounded border border-palette-hunter">
                  35mm f/1.8
                </span>
                <span className="bg-palette-carbon/80 px-2 py-0.5 rounded border border-palette-hunter">
                  ISO 100
                </span>
              </div>
            </div>
          </div>

          {/* ========================================================= */}
          {/* RIGHT HALF: THE TECHIE (Real Photo + Cyber Code Layer)    */}
          {/* ========================================================= */}
          <div
            className="absolute inset-0 transition-opacity duration-150"
            style={{
              clipPath: `polygon(${splitPos}% 0, 100% 0, 100% 100%, ${splitPos}% 100%)`,
            }}
          >
            {/* The Real Portrait - High-Tech Matrix Grading */}
            <img
              src="/profile.jpg"
              alt="Shuvronil - The Techie"
              className="w-full h-full object-cover object-[50%_15%] scale-125 transition-transform duration-500"
              style={{
                filter: 'contrast(1.15) brightness(0.92) hue-rotate(25deg)',
              }}
            />

            {/* Glowing Circuit Lines & HUD Overlays */}
            <svg
              className="absolute inset-0 w-full h-full pointer-events-none"
              viewBox="0 0 400 400"
            >
              {/* Circuit traces over right cheek & temple */}
              <g stroke="#a1cca5" strokeWidth="2" fill="none" opacity="0.85">
                <path d="M220 160 L260 160 L285 185 L330 185" />
                <circle cx="330" cy="185" r="3.5" fill="#a1cca5" />

                <path d="M230 190 L270 190 L290 215 L320 215" strokeDasharray="4 2" />
                <circle cx="320" cy="215" r="3" fill="#a1cca5" />

                <path d="M240 230 L275 230 L295 255 L340 255" />
                <circle cx="340" cy="255" r="3" fill="#8fb996" />

                <path d="M250 270 L280 270 L300 290 L330 290" strokeDasharray="3 3" />
                <circle cx="330" cy="290" r="2.5" fill="#a1cca5" />
              </g>

              {/* Monospace Code Stream floating on right */}
              <g fill="#a1cca5" fontFamily="monospace" fontSize="9" opacity="0.9">
                <text x="235" y="100">&lt;coder mode="active"&gt;</text>
                <text x="245" y="115">const upskill = () =&gt; &#123;</text>
                <text x="255" y="130">solveProblem();</text>
                <text x="255" y="145">git.commit();</text>
                <text x="245" y="320">&#125;;</text>
                <text x="235" y="335">&lt;/coder&gt;</text>
              </g>
            </svg>

            {/* Digital Scanlines overlay */}
            <div
              className="absolute inset-0 pointer-events-none opacity-20"
              style={{
                backgroundImage:
                  'repeating-linear-gradient(0deg, rgba(161,204,165,0.15), rgba(161,204,165,0.15) 1px, transparent 1px, transparent 3px)',
              }}
            />

            {/* Tech Terminal Prompt Badge */}
            <div className="absolute top-4 right-4 pointer-events-none px-2 py-0.5 rounded bg-palette-carbon/85 border border-palette-hunter text-[10px] font-mono text-palette-celadon">
              $ dev: 5th_sem
            </div>
          </div>

          {/* ========================================================= */}
          {/* THE SPLIT DIVIDER LINE & HANDLE                           */}
          {/* ========================================================= */}
          <div
            className="absolute top-0 bottom-0 pointer-events-none transition-all duration-75"
            style={{
              left: `${splitPos}%`,
              transform: 'translateX(-50%)',
            }}
          >
            {/* The vertical divider line */}
            <div className="w-[3px] h-full bg-gradient-to-b from-palette-celadon via-white to-palette-teal shadow-[0_0_12px_rgba(161,204,165,0.9)]" />

            {/* Center Slider Handle */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-8 h-8 rounded-full bg-palette-carbon border-2 border-white flex items-center justify-center shadow-lg">
              <div className="w-2.5 h-2.5 rounded-full bg-palette-celadon animate-ping opacity-75" />
              <div className="absolute w-2 h-2 rounded-full bg-palette-celadon" />
            </div>
          </div>

          {/* Interactive Cue Badges inside circle */}
          <div className="absolute bottom-4 inset-x-6 flex justify-between items-center text-[11px] pointer-events-none">
            <span
              className={`px-2.5 py-1 rounded-full transition-all duration-300 ${
                splitPos > 50
                  ? 'bg-palette-carbon/90 text-palette-celadon border border-palette-teal/50 shadow-md'
                  : 'text-palette-teal2/70 bg-palette-carbon/50'
              }`}
            >
              Story-Teller
            </span>

            <span
              className={`px-2.5 py-1 rounded-full transition-all duration-300 ${
                splitPos < 50
                  ? 'bg-palette-carbon/90 text-palette-celadon border border-palette-teal/50 shadow-md'
                  : 'text-palette-teal2/70 bg-palette-carbon/50'
              }`}
            >
              Techie
            </span>
          </div>
        </div>
      </div>

      {/* Quick Action Navigation Buttons */}
      <div className="mt-6 flex flex-wrap gap-3 justify-center">
        <button
          onClick={() => onSelectSide('storyteller')}
          className="flex items-center gap-2 px-4 py-2 rounded-xl text-xs sm:text-sm font-medium transition-all duration-300 bg-palette-card hover:bg-palette-elevated text-palette-celadon border border-palette-hunter hover:border-palette-teal hover:scale-105 active:scale-95"
        >
          <Film className="w-4 h-4 text-palette-teal" />
          <span>View Photography & Reels</span>
        </button>

        <button
          onClick={() => onSelectSide('techie')}
          className="flex items-center gap-2 px-4 py-2 rounded-xl text-xs sm:text-sm font-medium transition-all duration-300 bg-palette-card hover:bg-palette-elevated text-palette-celadon border border-palette-hunter hover:border-palette-teal hover:scale-105 active:scale-95"
        >
          <Code2 className="w-4 h-4 text-palette-celadon" />
          <span>Inspect Code & Problem Solving</span>
        </button>
      </div>

      <p className="text-xs text-palette-teal2 mt-2 text-center">
        Move your mouse horizontally across your portrait to reveal each side
      </p>
    </div>
  )
}
