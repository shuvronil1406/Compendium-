import React, { useState } from 'react'
import { siteConfig } from '../config/siteConfig'
import { Mail, Send, Camera, Code2, Instagram, Github, Linkedin, Check } from 'lucide-react'

export const ContactSection: React.FC = () => {
  const [topic, setTopic] = useState<'creative' | 'technical'>('creative')
  const [submitted, setSubmitted] = useState(false)
  const [formData, setFormData] = useState({ name: '', email: '', message: '' })

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    const subject = encodeURIComponent(
      `[Compendium ${topic === 'creative' ? 'Creative/Visual' : 'Tech/Dev'}] Collaboration from ${formData.name}`
    )
    const body = encodeURIComponent(
      `Hi ${siteConfig.personal.name},\n\n${formData.message}\n\nBest,\n${formData.name} (${formData.email})`
    )
    window.location.href = `mailto:${siteConfig.personal.name.toLowerCase()}@example.com?subject=${subject}&body=${body}`
    setSubmitted(true)
  }

  return (
    <section id="contact" className="py-16 px-4 sm:px-6 lg:px-8 bg-nightfall-dark border-t border-nightfall-velvet/40 relative">
      <div className="max-w-5xl mx-auto">
        <div className="text-center mb-12">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-nightfall-dark2 border border-nightfall-velvet text-nightfall-mauve text-xs font-semibold mb-3 shadow-sm">
            <Mail className="w-3.5 h-3.5 text-nightfall-lavender" />
            <span>LET'S CONNECT</span>
          </div>
          <h2 className="font-mirage text-3xl sm:text-5xl text-white tracking-wide">
            Start a Conversation
          </h2>
          <p className="font-montserrat text-nightfall-mauve/70 text-sm max-w-lg mx-auto mt-3 leading-relaxed">
            Whether you want to collaborate on a cinematic video shoot, discuss photography, or build software projects together—my inbox is always open.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-start">
          {/* Quick Info & Social Cards */}
          <div className="md:col-span-5 space-y-4">
            <div className="p-6 rounded-2xl bg-nightfall-dark2 border border-nightfall-velvet/50 shadow-sm">
              <h4 className="font-montserrat font-bold text-white text-base">Direct Channels</h4>
              <p className="font-montserrat text-xs text-nightfall-mauve/60 mt-1 mb-4">
                Reach out across your preferred platform.
              </p>

              <div className="space-y-3">
                <a
                  href={siteConfig.socials.instagram}
                  target="_blank"
                  rel="noreferrer"
                  className="flex items-center gap-3 p-3 rounded-xl bg-nightfall-ink border border-nightfall-velvet/50 hover:border-nightfall-lavender text-nightfall-mauve hover:text-white transition-all text-xs"
                >
                  <Instagram className="w-4 h-4 text-nightfall-lavender" />
                  <div>
                    <div className="font-semibold">Instagram</div>
                    <div className="text-[11px] text-nightfall-mauve/60">Photography, reels &amp; DMs</div>
                  </div>
                </a>

                <a
                  href={siteConfig.socials.github}
                  target="_blank"
                  rel="noreferrer"
                  className="flex items-center gap-3 p-3 rounded-xl bg-nightfall-ink border border-nightfall-velvet/50 hover:border-nightfall-lavender text-nightfall-mauve hover:text-white transition-all text-xs"
                >
                  <Github className="w-4 h-4 text-nightfall-lavender" />
                  <div>
                    <div className="font-semibold">GitHub</div>
                    <div className="text-[11px] text-nightfall-mauve/60">Repos, commits &amp; projects</div>
                  </div>
                </a>

                <a
                  href={siteConfig.socials.linkedin}
                  target="_blank"
                  rel="noreferrer"
                  className="flex items-center gap-3 p-3 rounded-xl bg-nightfall-ink border border-nightfall-velvet/50 hover:border-nightfall-lavender text-nightfall-mauve hover:text-white transition-all text-xs"
                >
                  <Linkedin className="w-4 h-4 text-nightfall-lavender" />
                  <div>
                    <div className="font-semibold">LinkedIn</div>
                    <div className="text-[11px] text-nightfall-mauve/60">Professional networking</div>
                  </div>
                </a>
              </div>
            </div>

            <div className="p-4 rounded-xl bg-nightfall-dark2 border border-nightfall-velvet/50 text-xs text-nightfall-mauve/80 shadow-sm">
              💡 <span className="text-nightfall-mauveMagic font-bold">College 5th Sem Status:</span> Actively seeking creative videography assignments &amp; developer internship opportunities.
            </div>
          </div>

          {/* Form Card */}
          <div className="md:col-span-7 p-6 sm:p-8 rounded-3xl bg-nightfall-dark2 border border-nightfall-velvet/50 shadow-sm">
            {submitted ? (
              <div className="text-center py-10 space-y-3">
                <div className="w-12 h-12 rounded-full bg-nightfall-ink border border-nightfall-velvet text-nightfall-lavender mx-auto flex items-center justify-center">
                  <Check className="w-6 h-6" />
                </div>
                <h4 className="font-mirage text-xl text-white">Opening Email Client</h4>
                <p className="font-montserrat text-sm text-nightfall-mauve/70 max-w-sm mx-auto">
                  Your mail client has been launched with your message drafted. You can also message directly on Instagram or GitHub.
                </p>
                <button
                  onClick={() => setSubmitted(false)}
                  className="font-montserrat text-xs text-nightfall-mauveMagic font-semibold underline mt-4"
                >
                  Send another message
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4">
                {/* Topic Selector */}
                <div>
                  <label className="block font-montserrat text-xs font-semibold text-nightfall-mauve mb-2">
                    What are you reaching out for?
                  </label>
                  <div className="grid grid-cols-2 gap-3">
                    <button
                      type="button"
                      onClick={() => setTopic('creative')}
                      className={`flex items-center justify-center gap-2 p-2.5 rounded-xl text-xs font-semibold border transition-all font-montserrat ${
                        topic === 'creative'
                          ? 'bg-nightfall-velvet text-white border-nightfall-lavender shadow-sm'
                          : 'bg-nightfall-ink text-nightfall-mauve border-nightfall-velvet/50'
                      }`}
                    >
                      <Camera className="w-3.5 h-3.5" />
                      <span>Photography / Reels</span>
                    </button>

                    <button
                      type="button"
                      onClick={() => setTopic('technical')}
                      className={`flex items-center justify-center gap-2 p-2.5 rounded-xl text-xs font-semibold border transition-all font-montserrat ${
                        topic === 'technical'
                          ? 'bg-nightfall-velvet text-white border-nightfall-lavender shadow-sm'
                          : 'bg-nightfall-ink text-nightfall-mauve border-nightfall-velvet/50'
                      }`}
                    >
                      <Code2 className="w-3.5 h-3.5" />
                      <span>Software / Code</span>
                    </button>
                  </div>
                </div>

                <div>
                  <label className="block font-montserrat text-xs font-semibold text-nightfall-mauve mb-1">
                    Your Name
                  </label>
                  <input
                    type="text"
                    required
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    placeholder="e.g. Alex"
                    className="w-full px-4 py-2.5 rounded-xl bg-nightfall-ink border border-nightfall-velvet/50 text-sm text-white placeholder-nightfall-mauve/40 focus:outline-none focus:border-nightfall-lavender transition-colors font-montserrat"
                  />
                </div>

                <div>
                  <label className="block font-montserrat text-xs font-semibold text-nightfall-mauve mb-1">
                    Your Email
                  </label>
                  <input
                    type="email"
                    required
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    placeholder="alex@example.com"
                    className="w-full px-4 py-2.5 rounded-xl bg-nightfall-ink border border-nightfall-velvet/50 text-sm text-white placeholder-nightfall-mauve/40 focus:outline-none focus:border-nightfall-lavender transition-colors font-montserrat"
                  />
                </div>

                <div>
                  <label className="block font-montserrat text-xs font-semibold text-nightfall-mauve mb-1">
                    Message
                  </label>
                  <textarea
                    rows={4}
                    required
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    placeholder="Tell me about your idea, shoot, or project..."
                    className="w-full px-4 py-2.5 rounded-xl bg-nightfall-ink border border-nightfall-velvet/50 text-sm text-white placeholder-nightfall-mauve/40 focus:outline-none focus:border-nightfall-lavender transition-colors resize-none font-montserrat"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full py-3 rounded-xl font-montserrat font-semibold text-sm bg-nightfall-velvet text-white hover:bg-nightfall-lavender transition-colors flex items-center justify-center gap-2 shadow-md hover:shadow-nightfall-violet/40"
                >
                  <Send className="w-4 h-4" />
                  <span>Send Message</span>
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  )
}
