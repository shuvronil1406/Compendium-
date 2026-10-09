import React, { useState } from 'react'
import { siteConfig } from '../config/siteConfig'
import { SplitAvatar } from './SplitAvatar'
import { DivisionMode } from '../types/portfolio'
import { Camera, Film, Code2, Terminal, Flame, Compass, ChevronDown } from 'lucide-react'

interface SplitHeroProps {
  onSelectDivision: (mode: DivisionMode) => void
}

export const SplitHero: React.FC<SplitHeroProps> = ({ onSelectDivision }) => {
  const [hoveredSide, setHoveredSide] = useState<'none' | 'storyteller' | 'techie'>('none')

  return (
    <section id="hero" className="relative min-h-[calc(100vh-4rem)] flex flex-col justify-center items-center py-12 px-4 sm:px-6 lg:px-8 overflow-hidden bg-palette-carbon">
      {/* Background Ambience Gradient */}
      <div className="absolute inset-0 pointer-events-none -z-10">
        <div className="absolute top-1/4 left-1/4 -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-palette-hunter/20 rounded-full blur-3xl" />
        <div className="absolute top-1/4 right-1/4 translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-palette-teal/15 rounded-full blur-3xl" />
      </div>

      <div className="max-w-7xl w-full mx-auto grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
        {/* ========================================= */}
        {/* LEFT COLUMN: THE STORY-TELLER INTRO        */}
        {/* ========================================= */}
        <div
          onMouseEnter={() => setHoveredSide('storyteller')}
          onMouseLeave={() => setHoveredSide('none')}
          className={`lg:col-span-4 flex flex-col items-center lg:items-end text-center lg:text-right transition-all duration-300 ${
            hoveredSide === 'storyteller'
              ? 'scale-[1.02] text-palette-celadon'
              : hoveredSide === 'techie'
              ? 'opacity-40'
              : 'opacity-100'
          }`}
        >
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-palette-card border border-palette-hunter text-palette-celadon text-xs font-semibold mb-4">
            <Camera className="w-3.5 h-3.5 text-palette-teal" />
            <span>{siteConfig.storyteller.tag}</span>
          </div>

          <h2 className="text-4xl sm:text-5xl lg:text-6xl font-black text-white tracking-tight uppercase">
            story<span className="text-palette-celadon">teller</span>
          </h2>

          <p className="font-story text-3xl sm:text-4xl text-palette-celadon/90 my-2 tracking-wide">
            {siteConfig.storyteller.heading}
          </p>

          <p className="text-slate-300 text-sm sm:text-base max-w-sm mt-2 leading-relaxed">
            {siteConfig.personal.bioStory}
          </p>

          {/* Storyteller Highlights */}
          <div className="mt-6 flex flex-wrap gap-2 justify-center lg:justify-end">
            <span className="px-3 py-1 rounded-lg bg-palette-card border border-palette-border text-palette-teal text-xs flex items-center gap-1.5">
              <Film className="w-3 h-3" />
              Creative Reels
            </span>
            <span className="px-3 py-1 rounded-lg bg-palette-card border border-palette-border text-palette-teal text-xs flex items-center gap-1.5">
              <Compass className="w-3 h-3" />
              Street & Portraits
            </span>
          </div>

          <button
            onClick={() => onSelectDivision('storyteller')}
            className="mt-6 inline-flex items-center gap-2 px-5 py-2.5 rounded-xl font-medium text-sm bg-palette-hunter text-palette-celadon hover:bg-palette-teal hover:text-palette-carbon transition-all shadow-lg shadow-palette-hunter/30"
          >
            <Camera className="w-4 h-4" />
            <span>Enter Visual Studio</span>
          </button>
        </div>

        {/* ========================================= */}
        {/* CENTER COLUMN: INTERACTIVE SPLIT AVATAR   */}
        {/* ========================================= */}
        <div className="lg:col-span-4 flex justify-center py-4">
          <SplitAvatar
            activeHover={hoveredSide}
            onHoverChange={setHoveredSide}
            onSelectSide={(side) => onSelectDivision(side)}
          />
        </div>

        {/* ========================================= */}
        {/* RIGHT COLUMN: THE TECHIE INTRO            */}
        {/* ========================================= */}
        <div
          onMouseEnter={() => setHoveredSide('techie')}
          onMouseLeave={() => setHoveredSide('none')}
          className={`lg:col-span-4 flex flex-col items-center lg:items-start text-center lg:text-left transition-all duration-300 ${
            hoveredSide === 'techie'
              ? 'scale-[1.02] text-palette-celadon'
              : hoveredSide === 'storyteller'
              ? 'opacity-40'
              : 'opacity-100'
          }`}
        >
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-palette-card border border-palette-hunter text-palette-celadon text-xs font-semibold mb-4">
            <Terminal className="w-3.5 h-3.5 text-palette-teal" />
            <span>{siteConfig.techie.tag}</span>
          </div>

          <h2 className="text-4xl sm:text-5xl lg:text-6xl font-black text-white tracking-tight uppercase">
            &lt;<span className="text-palette-celadon">techie</span> /&gt;
          </h2>

          <p className="font-tech font-semibold text-xl sm:text-2xl text-palette-celadon/90 my-2 tracking-tight">
            {siteConfig.techie.heading}
          </p>

          <p className="text-slate-300 text-sm sm:text-base max-w-sm mt-2 leading-relaxed">
            {siteConfig.personal.bioTech}
          </p>

          {/* Techie Highlights */}
          <div className="mt-6 flex flex-wrap gap-2 justify-center lg:justify-start">
            <span className="px-3 py-1 rounded-lg bg-palette-card border border-palette-border text-palette-teal text-xs flex items-center gap-1.5">
              <Code2 className="w-3 h-3" />
              Web Projects & TS
            </span>
            <span className="px-3 py-1 rounded-lg bg-palette-card border border-palette-border text-palette-teal text-xs flex items-center gap-1.5">
              <Flame className="w-3 h-3" />
              DSA & Problem Solving
            </span>
          </div>

          <button
            onClick={() => onSelectDivision('techie')}
            className="mt-6 inline-flex items-center gap-2 px-5 py-2.5 rounded-xl font-medium text-sm bg-palette-hunter text-palette-celadon hover:bg-palette-teal hover:text-palette-carbon transition-all shadow-lg shadow-palette-hunter/30"
          >
            <Code2 className="w-4 h-4" />
            <span>Inspect Dev Workspace</span>
          </button>
        </div>
      </div>

      {/* Down Scroll Indicator */}
      <div className="mt-12 flex flex-col items-center text-palette-teal2 text-xs animate-bounce">
        <span>Scroll to explore both divisions</span>
        <ChevronDown className="w-4 h-4 mt-1" />
      </div>
    </section>
  )
}
