import React from 'react'
import { DivisionMode } from '../types/portfolio'
import { siteConfig } from '../config/siteConfig'
import { Camera, Code2, Sparkles, Github, Instagram, Layers } from 'lucide-react'

interface NavbarProps {
  currentDivision: DivisionMode
  onDivisionChange: (mode: DivisionMode) => void
}

export const Navbar: React.FC<NavbarProps> = ({
  currentDivision,
  onDivisionChange,
}) => {
  return (
    <header className="sticky top-0 z-50 backdrop-blur-md bg-palette-carbon/85 border-b border-palette-border transition-all duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
        {/* Brand Logo */}
        <a href="#hero" className="flex items-center gap-2 group">
          <div className="w-9 h-9 rounded-xl bg-gradient-to-tr from-palette-hunter via-palette-teal to-palette-celadon p-[1.5px] transition-transform duration-300 group-hover:scale-105">
            <div className="w-full h-full bg-palette-carbon rounded-[10px] flex items-center justify-center">
              <Sparkles className="w-4 h-4 text-palette-celadon group-hover:rotate-12 transition-transform" />
            </div>
          </div>
          <div className="flex flex-col">
            <span className="font-bold tracking-wider text-base text-white group-hover:text-palette-celadon transition-colors">
              COMPENDIUM
            </span>
            <span className="text-[10px] text-palette-teal2 -mt-1 tracking-widest uppercase">
              {siteConfig.personal.name}
            </span>
          </div>
        </a>

        {/* Division Mode Switcher */}
        <div className="flex items-center p-1 rounded-2xl bg-palette-card border border-palette-border text-xs sm:text-sm">
          <button
            onClick={() => onDivisionChange('all')}
            className={`flex items-center gap-1.5 px-3 py-1.5 rounded-xl font-medium transition-all duration-200 ${
              currentDivision === 'all'
                ? 'bg-palette-hunter text-white shadow-sm'
                : 'text-palette-teal2 hover:text-palette-celadon'
            }`}
          >
            <Layers className="w-3.5 h-3.5 text-palette-celadon" />
            <span className="hidden sm:inline">Dual View</span>
          </button>

          <button
            onClick={() => onDivisionChange('storyteller')}
            className={`flex items-center gap-1.5 px-3 py-1.5 rounded-xl font-medium transition-all duration-200 ${
              currentDivision === 'storyteller'
                ? 'bg-palette-hunter text-palette-celadon border border-palette-teal/40 shadow-sm'
                : 'text-palette-teal2 hover:text-palette-celadon'
            }`}
          >
            <Camera className="w-3.5 h-3.5 text-palette-teal" />
            <span>Story-Teller</span>
          </button>

          <button
            onClick={() => onDivisionChange('techie')}
            className={`flex items-center gap-1.5 px-3 py-1.5 rounded-xl font-medium transition-all duration-200 ${
              currentDivision === 'techie'
                ? 'bg-palette-hunter text-palette-celadon border border-palette-teal/40 shadow-sm'
                : 'text-palette-teal2 hover:text-palette-celadon'
            }`}
          >
            <Code2 className="w-3.5 h-3.5 text-palette-celadon" />
            <span>Techie</span>
          </button>
        </div>

        {/* External Social / Action Shortcuts */}
        <div className="flex items-center gap-2 sm:gap-3">
          <a
            href={siteConfig.socials.instagram}
            target="_blank"
            rel="noreferrer"
            aria-label="Instagram profile"
            className="p-2 rounded-xl text-palette-teal2 hover:text-palette-celadon hover:bg-palette-card transition-colors"
            title="Instagram (Reels & Photography)"
          >
            <Instagram className="w-4 h-4" />
          </a>

          <a
            href={siteConfig.socials.github}
            target="_blank"
            rel="noreferrer"
            aria-label="GitHub profile"
            className="p-2 rounded-xl text-palette-teal2 hover:text-palette-celadon hover:bg-palette-card transition-colors"
            title="GitHub (Repositories & Code)"
          >
            <Github className="w-4 h-4" />
          </a>

          <a
            href="#contact"
            className="hidden md:inline-flex items-center px-3.5 py-1.5 rounded-xl text-xs font-semibold bg-palette-hunter text-palette-celadon hover:bg-palette-teal hover:text-palette-carbon transition-colors"
          >
            Connect
          </a>
        </div>
      </div>
    </header>
  )
}
