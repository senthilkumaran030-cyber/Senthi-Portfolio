import { motion } from 'framer-motion'
import { GraduationCap, Calendar, Building2, BookOpen } from 'lucide-react'
import SectionHeader from './SectionHeader'
import { EDUCATION } from '../data/portfolioData'

export default function Education() {
  return (
    <section id="education" className="relative py-24 sm:py-28">
      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="Academic Journey"
          title="Education"
          highlight="Timeline"
          subtitle="Structured academic progression from core Computer Science Engineering to Artificial Intelligence & Data Science."
        />

        <div className="relative pl-6 sm:pl-10">
          {/* Vertical glowing timeline spine */}
          <div className="absolute top-2 bottom-2 left-2.5 w-px bg-gradient-to-b from-cyan-400 via-purple-500 to-transparent sm:left-4" />

          <div className="space-y-10">
            {EDUCATION.map((edu, idx) => (
              <motion.div
                key={edu.id}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, amount: 0.25 }}
                transition={{ duration: 0.5, delay: idx * 0.12 }}
                className="relative"
              >
                {/* Glowing Timeline Node */}
                <div className="absolute top-6 -left-[1.45rem] flex h-5 w-5 items-center justify-center rounded-full border border-cyan-400 bg-[#080808] shadow-[0_0_16px_rgba(34,211,238,0.7)] sm:-left-[2.05rem]">
                  <span className="h-2 w-2 rounded-full bg-purple-400" />
                </div>

                <div className="glass-card glass-card-hover rounded-3xl p-6 sm:p-8">
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <div className="inline-flex items-center gap-2 rounded-full border border-purple-500/35 bg-purple-500/15 px-3.5 py-1 font-mono text-xs font-semibold text-purple-200">
                      <Calendar className="h-3.5 w-3.5 text-cyan-300" />
                      {edu.year}
                    </div>
                    <span
                      className={`font-mono rounded-full px-3 py-1 text-[11px] font-semibold tracking-wider uppercase ${
                        edu.status === 'Pursuing'
                          ? 'border border-cyan-400/35 bg-cyan-500/15 text-cyan-300'
                          : 'border border-emerald-400/30 bg-emerald-500/10 text-emerald-300'
                      }`}
                    >
                      {edu.status}
                    </span>
                  </div>

                  <div className="mt-5 flex items-start gap-4">
                    <div className="hidden h-12 w-12 shrink-0 items-center justify-center rounded-2xl border border-white/10 bg-white/[0.04] text-cyan-300 sm:flex">
                      <GraduationCap className="h-6 w-6" />
                    </div>
                    <div className="flex-1">
                      <h3 className="font-display text-xl font-bold text-white sm:text-2xl">
                        {edu.degree}
                      </h3>

                      <div className="mt-2 flex flex-col gap-1.5 text-sm text-slate-300 sm:flex-row sm:flex-wrap sm:items-center sm:gap-5">
                        <span className="inline-flex items-center gap-2 font-medium text-purple-200">
                          <Building2 className="h-4 w-4 text-purple-400" />
                          {edu.college}
                        </span>
                        <span className="inline-flex items-center gap-2 text-slate-300">
                          <BookOpen className="h-4 w-4 text-cyan-400" />
                          {edu.department}
                        </span>
                      </div>

                      <ul className="mt-4 space-y-2 border-t border-white/10 pt-4 text-xs leading-relaxed text-slate-400 sm:text-sm">
                        {edu.highlights.map((point) => (
                          <li key={point} className="flex items-start gap-2.5">
                            <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-cyan-400" />
                            <span>{point}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
