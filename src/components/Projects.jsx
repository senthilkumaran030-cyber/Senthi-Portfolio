import { useEffect, useRef, useState } from 'react'
import { motion } from 'framer-motion'
import { Github, ArrowUpRight, Layers, CheckCircle2, X } from 'lucide-react'
import SectionHeader from './SectionHeader'
import { PROJECTS } from '../data/portfolioData'

export default function Projects() {
  const [selectedProject, setSelectedProject] = useState(null)
  const dialogRef = useRef(null)

  useEffect(() => {
    const dialog = dialogRef.current
    if (!dialog) return
    if (selectedProject && !dialog.open) {
      dialog.showModal()
    } else if (!selectedProject && dialog.open) {
      dialog.close()
    }
  }, [selectedProject])

  return (
    <section id="projects" className="relative py-24 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="Featured Work"
          title="Selected"
          highlight="Projects"
          subtitle="Real-world builds combining web engineering, personal finance analytics, and AI-driven automation."
        />

        <div className="mx-auto grid max-w-5xl grid-cols-1 gap-8 md:grid-cols-2">
          {PROJECTS.map((project, idx) => (
            <motion.article
              key={project.id}
              initial={{ opacity: 0, y: 26 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
              whileHover={{ y: -6 }}
              className="glass-card glass-card-hover group flex flex-col overflow-hidden rounded-3xl"
            >
              {/* Project Image */}
              <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#0c0c12]">
                <img
                  src={project.image}
                  alt={project.title}
                  loading="lazy"
                  className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0b0b10] via-[#0b0b10]/20 to-transparent" />
                <span className="font-mono absolute top-4 left-4 rounded-full border border-white/15 bg-black/60 px-3 py-1 text-[11px] font-medium text-cyan-300 backdrop-blur-md">
                  {project.category}
                </span>
              </div>

              {/* Project Content */}
              <div className="flex flex-1 flex-col p-6">
                <div className="mb-1 font-mono text-xs font-medium tracking-wider text-purple-300 uppercase">
                  {project.subtitle}
                </div>
                <h3 className="font-display text-lg leading-snug font-bold text-white sm:text-xl">
                  {project.title}
                </h3>

                <p className="mt-3 flex-1 text-sm leading-relaxed text-slate-400">
                  {project.description}
                </p>

                {/* Tech Tags */}
                <div className="mt-5 flex flex-wrap gap-2">
                  {project.technologies.map((tech) => (
                    <span
                      key={tech}
                      className="font-mono rounded-lg border border-white/10 bg-white/[0.04] px-2.5 py-1 text-[11px] font-medium text-slate-200"
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                {/* Action Buttons */}
                <div className="mt-6 flex items-center gap-3 border-t border-white/10 pt-5">
                  <a
                    href={project.githubUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex flex-1 items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-purple-600/90 to-cyan-500/90 px-4 py-2.5 text-xs font-semibold text-white shadow-[0_0_20px_rgba(139,92,246,0.3)] transition hover:from-purple-500 hover:to-cyan-400"
                  >
                    <Github className="h-4 w-4" />
                    GitHub
                  </a>
                  <button
                    type="button"
                    onClick={() => setSelectedProject(project)}
                    className="inline-flex items-center justify-center gap-1.5 rounded-xl border border-white/15 bg-white/[0.04] px-4 py-2.5 text-xs font-semibold text-slate-200 transition hover:border-cyan-400/50 hover:text-cyan-200"
                  >
                    <Layers className="h-3.5 w-3.5" />
                    Details
                  </button>
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>

      {/* Native Top-Layer Modal Dialog for Project Highlights */}
      <dialog
        ref={dialogRef}
        onClose={() => setSelectedProject(null)}
        onClick={(e) => {
          if (e.target === dialogRef.current) setSelectedProject(null)
        }}
        className="portfolio-dialog m-auto w-[min(92vw,42rem)] rounded-3xl border border-white/15 bg-[#0e0e15] p-0 text-slate-100 shadow-[0_30px_90px_rgba(0,0,0,0.85)]"
      >
        {selectedProject && (
          <div className="overflow-hidden rounded-3xl">
            <div className="relative aspect-[16/9] w-full bg-black">
              <img
                src={selectedProject.image}
                alt={selectedProject.title}
                className="h-full w-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#0e0e15] via-transparent to-black/40" />
              <button
                type="button"
                onClick={() => setSelectedProject(null)}
                aria-label="Close project details"
                className="absolute top-4 right-4 rounded-full border border-white/20 bg-black/70 p-2 text-slate-200 backdrop-blur-md transition hover:border-cyan-400 hover:text-white"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="p-6 sm:p-8">
              <span className="font-mono text-xs tracking-widest text-cyan-300 uppercase">
                {selectedProject.category} · {selectedProject.subtitle}
              </span>
              <h3 className="font-display mt-1 text-2xl font-bold text-white">
                {selectedProject.title}
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-slate-300">
                {selectedProject.description}
              </p>

              <div className="mt-5 space-y-2.5">
                <div className="text-xs font-semibold tracking-wider text-purple-300 uppercase">
                  Key Highlights
                </div>
                {selectedProject.highlights.map((item) => (
                  <div key={item} className="flex items-start gap-2.5 text-sm text-slate-300">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-cyan-400" />
                    <span>{item}</span>
                  </div>
                ))}
              </div>

              <div className="mt-6 flex flex-wrap gap-2">
                {selectedProject.technologies.map((tech) => (
                  <span
                    key={tech}
                    className="font-mono rounded-lg border border-purple-500/25 bg-purple-500/10 px-3 py-1 text-xs text-purple-200"
                  >
                    {tech}
                  </span>
                ))}
              </div>

              <div className="mt-7 flex flex-wrap justify-end gap-3 border-t border-white/10 pt-5">
                <button
                  type="button"
                  onClick={() => setSelectedProject(null)}
                  className="rounded-xl border border-white/15 px-5 py-2.5 text-xs font-semibold text-slate-300 transition hover:bg-white/5 hover:text-white"
                >
                  Close
                </button>
                <a
                  href={selectedProject.githubUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-purple-600 to-cyan-500 px-5 py-2.5 text-xs font-semibold text-white"
                >
                  <Github className="h-4 w-4" />
                  View on GitHub
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </a>
              </div>
            </div>
          </div>
        )}
      </dialog>
    </section>
  )
}
