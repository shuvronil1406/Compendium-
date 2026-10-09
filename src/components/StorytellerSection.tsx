import React, { useState } from 'react'
import { photoGallery, videoReels } from '../data/storytellerData'
import { siteConfig } from '../config/siteConfig'
import { PhotoItem, ReelItem } from '../types/portfolio'
import { Camera, Film, Play, X, Sliders, Eye, Sparkles } from 'lucide-react'

export const StorytellerSection: React.FC = () => {
  const [activeCategory, setActiveCategory] = useState<string>('All')
  const [selectedPhoto, setSelectedPhoto] = useState<PhotoItem | null>(null)
  const [selectedReel, setSelectedReel] = useState<ReelItem | null>(null)

  const categories = ['All', 'Cinematic', 'Street', 'Portrait', 'Landscape', 'Creative']

  const filteredPhotos = activeCategory === 'All'
    ? photoGallery
    : photoGallery.filter((p) => p.category === activeCategory)

  return (
    <section id="storyteller" className="py-16 px-4 sm:px-6 lg:px-8 bg-nightfall-dark relative">
      <div className="max-w-7xl mx-auto">

        {/* Quick Stats */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-16">
          {siteConfig.storyteller.stats.map((stat, i) => (
            <div key={i} className="p-4 rounded-2xl bg-nightfall-dark2 border border-nightfall-velvet/60 text-center shadow-md hover:border-nightfall-lavender transition-colors">
              <div className="font-mirage text-3xl sm:text-4xl text-nightfall-mauveMagic">{stat.value}</div>
              <div className="text-xs text-nightfall-mauve/70 mt-1 uppercase tracking-wider font-montserrat">{stat.label}</div>
            </div>
          ))}
        </div>

        {/* ===== CREATIVE REELS ===== */}
        <div className="mb-20">
          <div className="flex items-center justify-between mb-6">
            <div className="flex items-center gap-2.5">
              <Film className="w-5 h-5 text-nightfall-lavender" />
              <h3 className="font-mirage text-2xl sm:text-3xl text-white tracking-wide">Creative Reels & Motion</h3>
            </div>
            <span className="text-xs text-nightfall-mauve/60 font-montserrat">Click to preview reel</span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {videoReels.map((reel) => (
              <div
                key={reel.id}
                onClick={() => setSelectedReel(reel)}
                className="group relative rounded-2xl overflow-hidden bg-nightfall-dark2 border border-nightfall-velvet/50 hover:border-nightfall-lavender cursor-pointer transition-all duration-300 hover:-translate-y-1 hover:shadow-xl hover:shadow-nightfall-violet/20"
              >
                <div className="aspect-[9/14] w-full overflow-hidden relative">
                  <img
                    src={reel.thumbnailUrl}
                    alt={reel.title}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                    loading="lazy"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-nightfall-dark via-nightfall-dark/30 to-transparent" />

                  <div className="absolute inset-0 flex items-center justify-center">
                    <div className="w-12 h-12 rounded-full bg-nightfall-mauveMagic/90 text-nightfall-dark flex items-center justify-center shadow-lg transition-transform duration-300 group-hover:scale-110">
                      <Play className="w-5 h-5 fill-nightfall-dark ml-0.5" />
                    </div>
                  </div>

                  <div className="absolute top-3 left-3 px-2.5 py-1 rounded-full bg-nightfall-dark/80 border border-nightfall-velvet text-[10px] text-nightfall-mauve font-semibold">
                    {reel.category}
                  </div>
                  <div className="absolute top-3 right-3 px-2 py-0.5 rounded-md bg-nightfall-dark/80 text-[10px] text-nightfall-lavender font-mono">
                    {reel.duration}
                  </div>

                  <div className="absolute bottom-3 inset-x-3">
                    <h4 className="font-montserrat text-sm font-bold text-white line-clamp-1 group-hover:text-nightfall-mauve transition-colors">
                      {reel.title}
                    </h4>
                    <p className="text-xs text-nightfall-mauve/70 line-clamp-2 mt-1">{reel.description}</p>
                    <div className="flex flex-wrap gap-1.5 mt-2">
                      {reel.tags.slice(0, 2).map((t, idx) => (
                        <span key={idx} className="text-[10px] px-2 py-0.5 rounded bg-nightfall-ink text-nightfall-mauve border border-nightfall-velvet">
                          {t}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* ===== PHOTO GALLERY ===== */}
        <div>
          <div className="flex flex-col sm:flex-row sm:items-center justify-between mb-8 gap-4">
            <div className="flex items-center gap-2.5">
              <Camera className="w-5 h-5 text-nightfall-lavender" />
              <h3 className="font-mirage text-2xl sm:text-3xl text-white tracking-wide">Curated Photo Series</h3>
            </div>

            <div className="flex flex-wrap gap-1.5 p-1 rounded-xl bg-nightfall-dark2 border border-nightfall-velvet/50">
              {categories.map((cat) => (
                <button
                  key={cat}
                  onClick={() => setActiveCategory(cat)}
                  className={`px-3 py-1 rounded-lg text-xs font-montserrat font-medium transition-colors ${
                    activeCategory === cat
                      ? 'bg-nightfall-velvet text-white border border-nightfall-lavender/50'
                      : 'text-nightfall-mauve/70 hover:text-nightfall-mauve'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredPhotos.map((photo) => (
              <div
                key={photo.id}
                onClick={() => setSelectedPhoto(photo)}
                className="group relative rounded-2xl overflow-hidden bg-nightfall-dark2 border border-nightfall-velvet/50 hover:border-nightfall-lavender cursor-pointer transition-all duration-300 hover:shadow-xl hover:shadow-nightfall-violet/20"
              >
                <div className="aspect-[4/3] w-full overflow-hidden relative">
                  <img
                    src={photo.imageUrl}
                    alt={photo.title}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                    loading="lazy"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-nightfall-dark via-nightfall-dark/20 to-transparent opacity-80 group-hover:opacity-95 transition-opacity" />

                  <div className="absolute top-3 left-3 px-2.5 py-1 rounded-full bg-nightfall-dark/80 border border-nightfall-velvet text-[10px] text-nightfall-mauve font-semibold">
                    {photo.category}
                  </div>
                  <div className="absolute top-3 right-3 opacity-0 group-hover:opacity-100 transition-opacity p-1.5 rounded-full bg-nightfall-dark/80 text-nightfall-mauve">
                    <Eye className="w-4 h-4" />
                  </div>

                  <div className="absolute bottom-3 inset-x-3">
                    <h4 className="font-montserrat text-sm font-bold text-white group-hover:text-nightfall-mauve transition-colors">
                      {photo.title}
                    </h4>
                    <p className="text-xs text-nightfall-mauve/70 line-clamp-1 mt-0.5">{photo.description}</p>

                    {photo.exif && (
                      <div className="mt-2 pt-2 border-t border-nightfall-velvet/50 flex items-center justify-between text-[10px] font-mono text-nightfall-lavender">
                        <span>{photo.exif.lens}</span>
                        <span>{photo.exif.aperture} • {photo.exif.shutter}</span>
                      </div>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* ===== GEAR SHOWCASE ===== */}
        <div className="mt-20 p-8 rounded-3xl bg-nightfall-dark2 border border-nightfall-velvet/50">
          <div className="flex items-center gap-2 mb-5 text-nightfall-mauve text-sm font-bold uppercase tracking-wider font-montserrat">
            <Sliders className="w-4 h-4 text-nightfall-lavender" />
            <span>Creative Arsenal & Workflow</span>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {siteConfig.storyteller.gearList.map((gear, idx) => (
              <div key={idx} className="p-4 rounded-xl bg-nightfall-ink border border-nightfall-velvet/60">
                <div className="font-montserrat font-semibold text-white text-sm">{gear.name}</div>
                <div className="text-xs text-nightfall-mauve/70 mt-1">{gear.desc}</div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* ===== PHOTO LIGHTBOX ===== */}
      {selectedPhoto && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-nightfall-dark/90 backdrop-blur-md">
          <div className="relative max-w-4xl w-full bg-nightfall-dark2 rounded-3xl overflow-hidden border border-nightfall-velvet shadow-2xl shadow-nightfall-violet/20">
            <button
              onClick={() => setSelectedPhoto(null)}
              className="absolute top-4 right-4 z-10 p-2 rounded-full bg-nightfall-dark text-nightfall-mauve hover:bg-nightfall-velvet transition-colors"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="grid grid-cols-1 md:grid-cols-12">
              <div className="md:col-span-8 bg-black flex items-center justify-center max-h-[70vh]">
                <img src={selectedPhoto.imageUrl} alt={selectedPhoto.title} className="w-full h-full object-contain" />
              </div>
              <div className="md:col-span-4 p-6 flex flex-col justify-between">
                <div>
                  <span className="text-xs font-semibold px-2.5 py-1 rounded-full bg-nightfall-ink text-nightfall-mauve border border-nightfall-velvet">
                    {selectedPhoto.category}
                  </span>
                  <h3 className="font-mirage text-2xl text-white mt-3 tracking-wide">{selectedPhoto.title}</h3>
                  <p className="font-montserrat text-sm text-nightfall-mauve/80 mt-2 leading-relaxed">{selectedPhoto.description}</p>
                </div>

                {selectedPhoto.exif && (
                  <div className="mt-6 pt-4 border-t border-nightfall-velvet/40">
                    <h5 className="text-xs font-bold uppercase text-nightfall-lavender tracking-wider mb-3 flex items-center gap-1.5">
                      <Sparkles className="w-3.5 h-3.5" />
                      Camera EXIF Data
                    </h5>
                    <div className="space-y-1.5 text-xs font-mono text-nightfall-mauve/90">
                      {[
                        ['Lens', selectedPhoto.exif.lens],
                        ['Aperture', selectedPhoto.exif.aperture],
                        ['Shutter', selectedPhoto.exif.shutter],
                        ['ISO', selectedPhoto.exif.iso],
                      ].map(([label, val]) => val && (
                        <div key={label} className="flex justify-between">
                          <span className="text-nightfall-mauve/50">{label}:</span>
                          <span>{val}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* ===== REEL PLAYER MODAL ===== */}
      {selectedReel && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-nightfall-dark/90 backdrop-blur-md">
          <div className="relative max-w-lg w-full bg-nightfall-dark2 rounded-3xl overflow-hidden border border-nightfall-velvet shadow-2xl shadow-nightfall-violet/20 p-4">
            <div className="flex items-center justify-between pb-3 border-b border-nightfall-velvet/40">
              <h3 className="font-montserrat text-base font-bold text-white">{selectedReel.title}</h3>
              <button onClick={() => setSelectedReel(null)} className="p-1.5 rounded-full text-nightfall-mauve/70 hover:text-white hover:bg-nightfall-ink">
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="my-4 aspect-[9/16] bg-black rounded-2xl overflow-hidden">
              {selectedReel.videoUrl ? (
                <video src={selectedReel.videoUrl} controls autoPlay className="w-full h-full object-cover" />
              ) : (
                <div className="flex flex-col items-center justify-center h-full text-nightfall-mauve/60">
                  <Play className="w-12 h-12 mb-2 opacity-40" />
                  <p className="text-sm font-montserrat">Video linked in siteConfig.ts</p>
                </div>
              )}
            </div>

            <p className="font-montserrat text-xs text-nightfall-mauve/70">{selectedReel.description}</p>
          </div>
        </div>
      )}
    </section>
  )
}
