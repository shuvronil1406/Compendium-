import React from 'react'
import { Link } from 'react-router-dom'
import { StorytellerSection } from '../components/StorytellerSection'
import { ContactSection } from '../components/ContactSection'
import { Footer } from '../components/Footer'
import { ArrowLeft, Camera, Instagram, Sparkles } from 'lucide-react'
import { siteConfig } from '../config/siteConfig'

export const StorytellerPage: React.FC = () => {
  return (
    <div className="min-h-screen bg-nightfall-dark text-white flex flex-col font-montserrat selection:bg-nightfall-violet selection:text-white">

      {/* Sticky Header */}
      <header className="sticky top-0 z-50 backdrop-blur-md bg-nightfall-dark/85 border-b border-nightfall-velvet/40 shadow-md">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          <Link
            to="/"
            className="flex items-center gap-2 px-3.5 py-1.5 rounded-xl bg-nightfall-dark2/80 hover:bg-nightfall-ink border border-nightfall-velvet/60 text-nightfall-mauve text-xs font-semibold transition-all hover:-translate-x-0.5"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Back to Compendium</span>
          </Link>

          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-xl bg-gradient-to-tr from-nightfall-velvet to-nightfall-mauveMagic flex items-center justify-center">
              <Camera className="w-4 h-4 text-white" />
            </div>
            <div className="flex flex-col">
              <span className="font-mirage text-sm tracking-wide text-white">THE STORY-TELLER</span>
              <span className="text-[10px] text-nightfall-lavender -mt-0.5 font-mono">Visuals & Cinematography</span>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <a
              href={siteConfig.socials.instagram}
              target="_blank"
              rel="noreferrer"
              className="p-2 rounded-xl text-nightfall-mauve hover:bg-nightfall-dark2 border border-nightfall-velvet/60 transition-colors"
            >
              <Instagram className="w-4 h-4" />
            </a>
            <Link
              to="/techie"
              className="hidden sm:inline-flex items-center gap-1.5 text-xs text-nightfall-mauve px-3 py-1.5 rounded-xl bg-nightfall-dark2/80 border border-nightfall-velvet/60 hover:bg-nightfall-ink transition-colors"
            >
              <span>Switch to Techie</span>
              <span>→</span>
            </Link>
          </div>
        </div>
      </header>

      {/* Hero Intro Banner */}
      <div className="py-14 px-4 sm:px-6 lg:px-8 bg-gradient-to-b from-nightfall-dark2 to-nightfall-dark border-b border-nightfall-velvet/30">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-nightfall-dark2 border border-nightfall-velvet text-nightfall-mauve text-xs font-semibold mb-4">
              <Sparkles className="w-3.5 h-3.5 text-nightfall-lavender" />
              <span>Cinematography • Visuals • Photography</span>
            </div>
            <h1 className="font-mirage text-4xl sm:text-6xl text-white tracking-wide">
              Frames, Motion & Emotion
            </h1>
            <p className="font-mirage italic text-2xl sm:text-3xl text-nightfall-lavender mt-2">
              Stories told through light, angles, and color science
            </p>
          </div>

          <p className="text-nightfall-mauve/80 font-montserrat text-sm max-w-md leading-relaxed">
            Welcome to my creative room. Explore my cinematic reels, curated photo series with camera EXIF data, and storytelling work born behind a lens.
          </p>
        </div>
      </div>

      {/* Main Storyteller Showcase */}
      <main className="flex-1">
        <StorytellerSection />
        <ContactSection />
      </main>

      <Footer />
    </div>
  )
}
