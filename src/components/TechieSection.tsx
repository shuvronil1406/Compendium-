import React from 'react'
import { techProjects, problemMetrics, skillCategories } from '../data/techieData'
import { siteConfig } from '../config/siteConfig'
import { Code2, ExternalLink, Github, Flame, Cpu, CheckCircle2, GitBranch } from 'lucide-react'

export const TechieSection: React.FC = () => {
  return (
    <section id="techie" className="py-16 px-4 sm:px-6 lg:px-8 bg-nightfall-dark relative">
      <div className="max-w-7xl mx-auto">

        {/* ===== PROBLEM SOLVING METRICS ===== */}
        <div className="mb-16">
          <div className="flex items-center gap-2.5 mb-6">
            <Flame className="w-5 h-5 text-nightfall-lavender" />
            <h3 className="font-montserrat font-bold text-xl sm:text-2xl text-white">Problem Solving & DSA Milestones</h3>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {problemMetrics.map((item, idx) => (
              <div
                key={idx}
                className="p-6 rounded-2xl bg-nightfall-dark2 border border-nightfall-velvet/50 hover:border-nightfall-lavender transition-all duration-300 hover:-translate-y-1 hover:shadow-lg hover:shadow-nightfall-violet/20"
              >
                <div className="flex items-center justify-between">
                  <span className="text-xs font-montserrat font-semibold px-2.5 py-1 rounded-full bg-nightfall-ink text-nightfall-mauve border border-nightfall-velvet">
                    {item.platform}
                  </span>
                  <Cpu className="w-4 h-4 text-nightfall-lavender" />
                </div>

                <div className="mt-4 flex items-baseline gap-2">
                  <span className="font-mirage text-5xl text-white">{item.solvedCount}+</span>
                  <span className="text-xs text-nightfall-mauve/60 font-montserrat">problems tackled</span>
                </div>

                <p className="font-montserrat text-xs text-nightfall-mauve/80 mt-2">
                  <strong className="text-nightfall-mauve">Key Focus:</strong> {item.highlight}
                </p>

                {item.profileUrl !== '#' && (
                  <a
                    href={item.profileUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="mt-4 inline-flex items-center gap-1.5 text-xs text-nightfall-mauveMagic hover:underline font-montserrat font-semibold"
                  >
                    <span>View Platform Profile</span>
                    <ExternalLink className="w-3 h-3" />
                  </a>
                )}
              </div>
            ))}
          </div>
        </div>

        {/* ===== HANDS-ON PROJECTS ===== */}
        <div className="mb-20">
          <div className="flex items-center justify-between mb-8">
            <div className="flex items-center gap-2.5">
              <Code2 className="w-5 h-5 text-nightfall-lavender" />
              <h3 className="font-montserrat font-bold text-xl sm:text-2xl text-white">Hands-on Projects</h3>
            </div>
            <a
              href={siteConfig.socials.github}
              target="_blank"
              rel="noreferrer"
              className="text-xs text-nightfall-mauveMagic hover:underline flex items-center gap-1 font-montserrat font-semibold"
            >
              <span>Explore GitHub</span>
              <ExternalLink className="w-3 h-3" />
            </a>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {techProjects.map((project) => (
              <div
                key={project.id}
                className="group p-6 rounded-3xl bg-nightfall-dark2 border border-nightfall-velvet/50 hover:border-nightfall-lavender transition-all duration-300 flex flex-col justify-between hover:shadow-xl hover:shadow-nightfall-violet/20"
              >
                <div>
                  <div className="flex items-center justify-between gap-4 mb-3">
                    <span className="text-[11px] font-montserrat font-semibold px-2.5 py-1 rounded-full bg-nightfall-ink text-nightfall-mauve border border-nightfall-velvet">
                      {project.category}
                    </span>
                    <a
                      href={project.githubUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="p-2 rounded-xl text-nightfall-mauve/60 hover:text-nightfall-mauve hover:bg-nightfall-ink transition-colors"
                    >
                      <Github className="w-4 h-4" />
                    </a>
                  </div>

                  <h4 className="font-montserrat font-bold text-xl text-white group-hover:text-nightfall-mauve transition-colors">
                    {project.title}
                  </h4>
                  <p className="text-xs text-nightfall-lavender font-mono mt-0.5">{project.subtitle}</p>
                  <p className="font-montserrat text-sm text-nightfall-mauve/70 mt-3 leading-relaxed">{project.description}</p>

                  <div className="mt-4 p-3.5 rounded-xl bg-nightfall-ink border border-nightfall-velvet/60">
                    <div className="text-[11px] font-montserrat font-semibold text-nightfall-mauve mb-1 flex items-center gap-1.5">
                      <CheckCircle2 className="w-3.5 h-3.5 text-nightfall-lavender" />
                      Problem Tackled & Solved:
                    </div>
                    <div className="font-montserrat text-xs text-nightfall-mauve/70 leading-normal">{project.problemSolved}</div>
                  </div>
                </div>

                <div className="mt-6 pt-4 border-t border-nightfall-velvet/30 flex flex-wrap gap-2 items-center justify-between">
                  <div className="flex flex-wrap gap-1.5">
                    {project.tags.map((tag, idx) => (
                      <span
                        key={idx}
                        className="text-[10px] px-2.5 py-1 rounded-md bg-nightfall-dark text-nightfall-mauve border border-nightfall-velvet/50 font-mono"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                  <a
                    href={project.githubUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1 text-xs text-nightfall-mauveMagic hover:underline font-montserrat font-semibold"
                  >
                    <span>Inspect Code</span>
                    <ExternalLink className="w-3 h-3" />
                  </a>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* ===== SKILLS MATRIX ===== */}
        <div className="mb-16">
          <div className="flex items-center gap-2.5 mb-8">
            <Cpu className="w-5 h-5 text-nightfall-lavender" />
            <h3 className="font-montserrat font-bold text-xl sm:text-2xl text-white">Skills & Fundamentals</h3>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {skillCategories.map((cat, i) => (
              <div key={i} className="p-6 rounded-2xl bg-nightfall-dark2 border border-nightfall-velvet/50 shadow-md">
                <h4 className="font-montserrat font-bold text-base text-white">{cat.title}</h4>
                <p className="font-montserrat text-xs text-nightfall-mauve/60 mt-1 mb-4">{cat.description}</p>
                <div className="space-y-3">
                  {cat.items.map((skill, sIdx) => (
                    <div key={sIdx} className="p-2.5 rounded-xl bg-nightfall-ink border border-nightfall-velvet/50">
                      <div className="flex items-center justify-between">
                        <span className="font-montserrat text-sm font-semibold text-white">{skill.name}</span>
                        <span className="text-[10px] px-2 py-0.5 rounded bg-nightfall-velvet/40 text-nightfall-mauve border border-nightfall-velvet font-montserrat">
                          {skill.level}
                        </span>
                      </div>
                      {skill.highlight && (
                        <div className="font-montserrat text-[11px] text-nightfall-mauve/60 mt-1">{skill.highlight}</div>
                      )}
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* ===== LEARNING MILESTONES ===== */}
        <div className="p-8 rounded-3xl bg-nightfall-dark2 border border-nightfall-velvet/50">
          <div className="flex items-center gap-2 mb-5 text-nightfall-mauve text-sm font-montserrat font-bold uppercase tracking-wider">
            <GitBranch className="w-4 h-4 text-nightfall-lavender" />
            <span>Active Learning & Engineering Habits</span>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {siteConfig.techie.learningMilestones.map((item, idx) => (
              <div key={idx} className="p-4 rounded-xl bg-nightfall-ink border border-nightfall-velvet/50">
                <div className="font-montserrat font-semibold text-white text-sm">{item.topic}</div>
                <div className="font-mono text-xs text-nightfall-mauveMagic mt-1">{item.status}</div>
              </div>
            ))}
          </div>
        </div>

      </div>
    </section>
  )
}
