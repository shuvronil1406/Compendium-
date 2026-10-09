import React from 'react'
import { siteConfig } from '../config/siteConfig'
import { Heart, ArrowUp } from 'lucide-react'

export const Footer: React.FC = () => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  return (
    <footer className="py-10 px-4 sm:px-6 lg:px-8 bg-nightfall-dark border-t border-nightfall-velvet/40 text-xs text-nightfall-mauve/60 font-montserrat">
      <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4">
        <div className="flex items-center gap-2">
          <span>© {new Date().getFullYear()} {siteConfig.personal.name}</span>
          <span>•</span>
          <span className="flex items-center gap-1 text-nightfall-mauveMagic">
            Crafted with <Heart className="w-3 h-3 text-nightfall-mauveMagic fill-nightfall-mauveMagic" /> &amp; Code
          </span>
        </div>

        <div className="flex items-center gap-4">
          <span className="font-mono text-[11px] text-nightfall-mauve/40">
            Vite • React • TypeScript • Tailwind CSS
          </span>

          <button
            onClick={scrollToTop}
            aria-label="Scroll to top"
            className="p-2 rounded-xl bg-nightfall-dark2 hover:bg-nightfall-ink text-nightfall-lavender transition-colors border border-nightfall-velvet/50"
          >
            <ArrowUp className="w-4 h-4" />
          </button>
        </div>
      </div>
    </footer>
  )
}
