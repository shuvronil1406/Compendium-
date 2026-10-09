import React, { useState, useEffect, useRef } from 'react'
import { useNavigate } from 'react-router-dom'
import { siteConfig } from '../config/siteConfig'
import { Camera, Terminal, ArrowRight, Sparkles } from 'lucide-react'

export const LandingPage: React.FC = () => {
  const navigate = useNavigate()

  // Stages of Choreographed Sequence:
  // 0: Pure dark canvas with ONLY "Shuvronil" reveal in center
  // 1: Name smoothly glides above and circular portrait emerges
  // 2: The landing page (Story-Teller & Techie doors, header, footer) is slowly revealed
  const [stage, setStage] = useState<0 | 1 | 2>(0)
  const [splitPos, setSplitPos] = useState(50)
  const [hoveredSide, setHoveredSide] = useState<'none' | 'storyteller' | 'techie'>('none')
  const portraitRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    // Stage 0 -> Stage 1: After 2.0s, move name above and emerge portrait
    const t1 = setTimeout(() => {
      setStage(1)
    }, 2000)

    // Stage 1 -> Stage 2: After 3.4s, slowly reveal full landing page doors
    const t2 = setTimeout(() => {
      setStage(2)
    }, 3400)

    return () => {
      clearTimeout(t1)
      clearTimeout(t2)
    }
  }, [])

  // Mouse tracking on portrait
  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (stage < 2 || !portraitRef.current) return
    const rect = portraitRef.current.getBoundingClientRect()
    const x = e.clientX - rect.left
    const percent = Math.max(15, Math.min(85, (x / rect.width) * 100))
    setSplitPos(percent)

    if (percent < 45) {
      setHoveredSide('techie')
    } else if (percent > 55) {
      setHoveredSide('storyteller')
    } else {
      setHoveredSide('none')
    }
  }

  const handleMouseLeave = () => {
    setSplitPos(50)
    setHoveredSide('none')
  }

  return (
    <div className="min-h-screen bg-nightfall-dark text-white flex flex-col justify-between items-center p-6 sm:p-10 select-none overflow-hidden relative font-montserrat">
      {/* Background Ambience in Vivid Nightfall */}
      <div className="absolute inset-0 pointer-events-none -z-10">
        <div className="absolute top-1/4 left-1/4 -translate-x-1/2 -translate-y-1/2 w-[550px] h-[550px] bg-nightfall-ink/40 rounded-full blur-[120px]" />
        <div className="absolute top-1/3 right-1/4 translate-x-1/2 -translate-y-1/2 w-[550px] h-[550px] bg-nightfall-violet/20 rounded-full blur-[120px]" />
      </div>

      {/* ========================================================= */}
      {/* TOP HEADER: Reveals slowly in Stage 2                     */}
      {/* ========================================================= */}
      <header
        className={`w-full max-w-6xl flex items-center justify-between z-20 transition-all duration-1000 ${
          stage === 2 ? 'opacity-100 translate-y-0' : 'opacity-0 -translate-y-6 pointer-events-none'
        }`}
      >
        <div className="flex items-center gap-2.5">
          <div className="w-8 h-8 rounded-xl bg-gradient-to-tr from-nightfall-violet to-nightfall-mauveMagic flex items-center justify-center font-bold text-xs text-nightfall-dark shadow-md">
            C
          </div>
          <span className="font-montserrat font-bold tracking-[0.2em] text-xs text-nightfall-mauve uppercase">
            Compendium
          </span>
        </div>

        <div className="text-[11px] font-mono text-nightfall-mauve/80 bg-nightfall-dark2/80 px-3.5 py-1 rounded-full border border-nightfall-velvet/60 shadow-sm">
          5th Sem CS • Visual Arts & Engineering
        </div>
      </header>

      {/* ========================================================= */}
      {/* CENTER STAGE: THE CHOREOGRAPHED DUAL REVEAL               */}
      {/* ========================================================= */}
      <main className="w-full max-w-6xl my-auto flex flex-col items-center text-center z-10 py-4 relative">
        {/* NAME TITLE: Starts centered in Stage 0, then smoothly glides above in Stage 1 & 2 */}
        <div
          className={`transition-all duration-1000 ease-[cubic-bezier(0.16,1,0.3,1)] ${
            stage === 0
              ? 'translate-y-[28vh] scale-110'
              : 'translate-y-0 scale-100 mb-6 sm:mb-8'
          }`}
        >
          {stage >= 1 && (
            <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-nightfall-dark2/80 border border-nightfall-velvet/60 text-nightfall-mauve text-xs font-medium mb-3 shadow-sm transition-opacity duration-700">
              <Sparkles className="w-3.5 h-3.5 text-nightfall-lavender" />
              <span>The Portfolio of</span>
            </div>
          )}

          {/* NAME IN "MADE MIRAGE" FONT */}
          <h1 className="font-mirage text-5xl sm:text-7xl md:text-8xl tracking-[0.22em] uppercase text-transparent bg-clip-text bg-gradient-to-r from-nightfall-mauve via-white to-nightfall-mauveMagic animate-name-reveal drop-shadow-[0_4px_24px_rgba(157,78,221,0.3)]">
            {siteConfig.personal.name}
          </h1>

          {stage >= 1 && (
            <p className="text-xs sm:text-sm font-mono tracking-[0.25em] text-nightfall-lavender mt-2 uppercase opacity-90 transition-opacity duration-700">
              Cinematography & Photography • Software Engineering
            </p>
          )}
        </div>

        {/* ========================================================= */}
        {/* PORTRAIT & DOORS CONTAINER                                */}
        {/* ========================================================= */}
        {stage >= 1 && (
          <div className="w-full grid grid-cols-1 lg:grid-cols-12 gap-8 items-center mt-2">
            {/* LEFT DOOR: THE STORY-TELLER */}
            <div
              onClick={() => navigate('/storyteller')}
              onMouseEnter={() => {
                setHoveredSide('storyteller')
                setSplitPos(70)
              }}
              onMouseLeave={() => {
                setHoveredSide('none')
                setSplitPos(50)
              }}
              className={`lg:col-span-4 flex flex-col items-center lg:items-end text-center lg:text-right cursor-pointer group transition-all duration-1000 ${
                stage === 2
                  ? 'opacity-100 translate-x-0'
                  : 'opacity-0 -translate-x-12 pointer-events-none'
              } ${
                hoveredSide === 'storyteller'
                  ? 'scale-[1.03]'
                  : hoveredSide === 'techie'
                  ? 'opacity-40'
                  : 'opacity-100'
              }`}
            >
              <div className="p-6 rounded-3xl bg-nightfall-dark2/90 border-2 border-nightfall-velvet/70 hover:border-nightfall-lavender shadow-xl hover:shadow-2xl hover:shadow-nightfall-violet/30 transition-all duration-300 w-full max-w-sm backdrop-blur-md">
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-nightfall-ink/80 border border-nightfall-velvet text-nightfall-mauve text-xs font-semibold mb-3">
                  <Camera className="w-3.5 h-3.5 text-nightfall-lavender" />
                  <span>Visual Arts & Motion</span>
                </div>

                <h2 className="font-mirage text-3xl sm:text-4xl text-white tracking-wide group-hover:text-nightfall-mauve transition-colors">
                  The Story<span className="text-nightfall-lavender">-Teller</span>
                </h2>

                <p className="font-mirage italic text-lg text-nightfall-mauve/90 my-1">
                  Frames, Motion & Emotion
                </p>

                <p className="text-xs text-nightfall-mauve/70 mt-2 leading-relaxed">
                  Creative reels, cinematic color grading, and candid photography frozen through the camera lens.
                </p>

                <div className="mt-4 pt-3 border-t border-nightfall-ink flex items-center justify-end gap-1.5 text-xs font-bold text-nightfall-mauve group-hover:gap-2.5 transition-all">
                  <span>Enter Visual Studio</span>
                  <ArrowRight className="w-4 h-4" />
                </div>
              </div>
            </div>

            {/* CENTER: CIRCULAR SPLIT PORTRAIT */}
            <div
              className={`lg:col-span-4 flex justify-center transition-all duration-1000 ${
                stage >= 1
                  ? 'opacity-100 scale-100 animate-scale-spring'
                  : 'opacity-0 scale-75 pointer-events-none'
              }`}
            >
              <div className="relative p-2 rounded-full bg-gradient-to-tr from-nightfall-velvet via-nightfall-violet to-nightfall-mauveMagic shadow-2xl shadow-nightfall-violet/40">
                <div
                  ref={portraitRef}
                  onMouseMove={handleMouseMove}
                  onMouseLeave={handleMouseLeave}
                  className="relative w-64 h-64 sm:w-72 sm:h-72 md:w-80 md:h-80 rounded-full overflow-hidden cursor-ew-resize select-none bg-nightfall-dark border-2 border-nightfall-velvet shadow-inner"
                >
                  {/* Left Half: Story-Teller Face Treatment */}
                  <div
                    className="absolute inset-0 transition-opacity duration-150"
                    style={{
                      clipPath: `polygon(0 0, ${splitPos}% 0, ${splitPos}% 100%, 0 100%)`,
                    }}
                  >
                    <img
                      src="/profile.jpg"
                      alt="Shuvronil - The Storyteller"
                      className="w-full h-full object-cover object-[50%_15%] scale-125"
                      style={{
                        filter: 'contrast(1.1) saturate(1.25) brightness(1.05)',
                      }}
                    />

                    {/* Violet/Mauve Brushstroke Overlay */}
                    <svg
                      className="absolute inset-0 w-full h-full pointer-events-none mix-blend-color-dodge opacity-60"
                      viewBox="0 0 400 400"
                    >
                      <path
                        d="M60 120 C100 80, 160 90, 180 140 C150 170, 90 190, 70 140 Z"
                        fill="#9d4edd"
                        opacity="0.6"
                      />
                      <path
                        d="M80 160 C120 130, 170 150, 190 200 C150 230, 110 220, 80 180 Z"
                        fill="#c77dff"
                        opacity="0.5"
                      />
                    </svg>

                    {/* Viewfinder Badge */}
                    <div className="absolute top-4 left-4 pointer-events-none px-2 py-0.5 rounded-full bg-nightfall-dark/80 border border-nightfall-velvet text-[9px] font-mono text-nightfall-mauve font-bold">
                      ● REC 4K
                    </div>
                  </div>

                  {/* Right Half: Techie Face Treatment */}
                  <div
                    className="absolute inset-0 transition-opacity duration-150"
                    style={{
                      clipPath: `polygon(${splitPos}% 0, 100% 0, 100% 100%, ${splitPos}% 100%)`,
                    }}
                  >
                    <img
                      src="/profile.jpg"
                      alt="Shuvronil - The Techie"
                      className="w-full h-full object-cover object-[50%_15%] scale-125"
                      style={{
                        filter: 'contrast(1.2) brightness(0.92) hue-rotate(240deg)',
                      }}
                    />

                    {/* Circuit Traces in Mauve */}
                    <svg
                      className="absolute inset-0 w-full h-full pointer-events-none"
                      viewBox="0 0 400 400"
                    >
                      <g stroke="#c77dff" strokeWidth="2.5" fill="none" opacity="0.85">
                        <path d="M220 160 L260 160 L285 185 L330 185" />
                        <circle cx="330" cy="185" r="3.5" fill="#c77dff" />
                        <path d="M230 200 L270 200 L290 225 L320 225" strokeDasharray="4 2" />
                        <circle cx="320" cy="225" r="3" fill="#9d4edd" />
                      </g>
                      <g fill="#e0aaff" fontFamily="monospace" fontSize="9" opacity="0.95">
                        <text x="240" y="110">&lt;coder&gt;</text>
                        <text x="250" y="125">solve();</text>
                        <text x="240" y="310">&lt;/coder&gt;</text>
                      </g>
                    </svg>

                    {/* Tech Badge */}
                    <div className="absolute top-4 right-4 pointer-events-none px-2 py-0.5 rounded-full bg-nightfall-dark/80 border border-nightfall-velvet text-[9px] font-mono text-nightfall-mauve font-bold">
                      $ dev: 5th_sem
                    </div>
                  </div>

                  {/* Split Divider Line */}
                  <div
                    className="absolute top-0 bottom-0 pointer-events-none"
                    style={{
                      left: `${splitPos}%`,
                      transform: 'translateX(-50%)',
                    }}
                  >
                    <div className="w-[3px] h-full bg-gradient-to-b from-nightfall-mauve via-white to-nightfall-mauveMagic shadow-[0_0_12px_rgba(199,125,255,0.9)]" />
                    <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-7 h-7 rounded-full bg-nightfall-dark border-2 border-nightfall-mauve flex items-center justify-center shadow-lg">
                      <div className="w-2 h-2 rounded-full bg-nightfall-mauveMagic" />
                    </div>
                  </div>

                  {/* Bottom Interactive Cue */}
                  <div className="absolute bottom-3 inset-x-4 flex justify-between text-[10px] pointer-events-none font-bold">
                    <span className="px-2 py-0.5 rounded-full bg-nightfall-dark/90 text-nightfall-mauve border border-nightfall-velvet">
                      Story-Teller
                    </span>
                    <span className="px-2 py-0.5 rounded-full bg-nightfall-dark/90 text-nightfall-mauve border border-nightfall-velvet">
                      Techie
                    </span>
                  </div>
                </div>
              </div>
            </div>

            {/* RIGHT DOOR: THE TECHIE */}
            <div
              onClick={() => navigate('/techie')}
              onMouseEnter={() => {
                setHoveredSide('techie')
                setSplitPos(30)
              }}
              onMouseLeave={() => {
                setHoveredSide('none')
                setSplitPos(50)
              }}
              className={`lg:col-span-4 flex flex-col items-center lg:items-start text-center lg:text-left cursor-pointer group transition-all duration-1000 ${
                stage === 2
                  ? 'opacity-100 translate-x-0'
                  : 'opacity-0 translate-x-12 pointer-events-none'
              } ${
                hoveredSide === 'techie'
                  ? 'scale-[1.03]'
                  : hoveredSide === 'storyteller'
                  ? 'opacity-40'
                  : 'opacity-100'
              }`}
            >
              <div className="p-6 rounded-3xl bg-nightfall-dark2/90 border-2 border-nightfall-velvet/70 hover:border-nightfall-lavender shadow-xl hover:shadow-2xl hover:shadow-nightfall-violet/30 transition-all duration-300 w-full max-w-sm backdrop-blur-md">
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-nightfall-ink/80 border border-nightfall-velvet text-nightfall-mauve text-xs font-semibold mb-3">
                  <Terminal className="w-3.5 h-3.5 text-nightfall-lavender" />
                  <span>Code & Problem Solving</span>
                </div>

                <h2 className="font-montserrat font-bold text-2xl sm:text-3xl text-white tracking-tight group-hover:text-nightfall-mauve transition-colors">
                  &lt;The <span className="text-nightfall-lavender">Techie</span> /&gt;
                </h2>

                <p className="font-montserrat text-sm text-nightfall-mauve/90 my-1 font-semibold">
                  Algorithms, Web & Building
                </p>

                <p className="text-xs text-nightfall-mauve/70 mt-2 leading-relaxed">
                  5th-sem CS undergrad solving algorithmic challenges, crafting full-stack tools, and practicing clean Git workflows.
                </p>

                <div className="mt-4 pt-3 border-t border-nightfall-ink flex items-center justify-start gap-1.5 text-xs font-bold text-nightfall-mauve group-hover:gap-2.5 transition-all">
                  <span>Inspect Dev Workspace</span>
                  <ArrowRight className="w-4 h-4" />
                </div>
              </div>
            </div>
          </div>
        )}

        {/* INTERACTION HINT */}
        {stage === 2 && (
          <div className="mt-8 text-xs text-nightfall-lavender font-medium animate-fade-slow flex items-center gap-2">
            <span>Click either card to enter that dedicated room</span>
          </div>
        )}
      </main>

      {/* FOOTER: Reveals in Stage 2 */}
      <footer
        className={`w-full max-w-6xl flex flex-col sm:flex-row items-center justify-between text-xs text-nightfall-mauve/70 pt-4 border-t border-nightfall-velvet/40 z-20 gap-2 transition-all duration-1000 ${
          stage === 2 ? 'opacity-100' : 'opacity-0 pointer-events-none'
        }`}
      >
        <span>© {new Date().getFullYear()} {siteConfig.personal.name}</span>
        <span className="font-mono text-[11px]">
          MADE Mirage • Montserrat Alternates • Vivid Nightfall
        </span>
      </footer>
    </div>
  )
}
