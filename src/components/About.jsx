import { motion } from 'framer-motion'
import {
  Code2,
  BrainCircuit,
  Globe,
  BarChart3,
  Box,
  Clapperboard,
  Sparkles,
} from 'lucide-react'
import SectionHeader from './SectionHeader'
import { ABOUT_INTERESTS } from '../data/portfolioData'

const ICON_MAP = {
  Code2,
  BrainCircuit,
  Globe,
  BarChart3,
  Box,
  Clapperboard,
}

export default function About() {
  return (
    <section id="about" className="relative py-24 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="About Me"
          title="Bridging Code,"
          highlight="Intelligence & 3D Art"
          subtitle="Curious mind, continuous learner, and multidisciplinary creator passionate about turning ambitious ideas into impactful digital products."
        />

        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
          {/* Narrative Bio Card */}
          <motion.div
            initial={{ opacity: 0, x: -24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.55 }}
            className="glass-card glass-card-hover flex flex-col justify-between rounded-3xl p-7 sm:p-9 lg:col-span-5"
          >
            <div>
              <div className="mb-5 inline-flex items-center gap-2 rounded-xl border border-cyan-400/25 bg-cyan-500/10 px-3 py-1.5 text-xs font-semibold text-cyan-300">
                <Sparkles className="h-3.5 w-3.5" />
                Always Learning · Always Building
              </div>

              <h3 className="font-display text-2xl font-bold text-white sm:text-3xl">
                Engineering logic meets creative storytelling.
              </h3>

              <p className="mt-5 text-sm leading-relaxed text-slate-300 sm:text-base">
                I&apos;m <span className="font-semibold text-white">Senthil Kumaran M</span>, a
                Computer Science Diploma graduate currently pursuing my B.Tech in{' '}
                <span className="text-purple-300">Artificial Intelligence &amp; Data Science</span> at
                Adithya Institute of Technology.
              </p>

              <p className="mt-4 text-sm leading-relaxed text-slate-400 sm:text-base">
                I genuinely enjoy learning new technologies and building creative projects that blend{' '}
                <span className="text-slate-200">Software Development</span>,{' '}
                <span className="text-slate-200">AI &amp; Machine Learning</span>,{' '}
                <span className="text-slate-200">Web Development</span>, and{' '}
                <span className="text-slate-200">Data Analytics</span> with{' '}
                <span className="text-cyan-300">3D Design &amp; Visualization</span> and{' '}
                <span className="text-purple-300">Video Editing</span>.
              </p>
            </div>

            <div className="mt-8 grid grid-cols-3 gap-3 border-t border-white/10 pt-6">
              <div className="rounded-2xl bg-white/[0.03] p-3 text-center">
                <div className="font-display text-xl font-bold text-purple-300 sm:text-2xl">
                  12+
                </div>
                <div className="mt-0.5 text-[11px] text-slate-400">Certifications</div>
              </div>
              <div className="rounded-2xl bg-white/[0.03] p-3 text-center">
                <div className="font-display text-xl font-bold text-cyan-300 sm:text-2xl">
                  6
                </div>
                <div className="mt-0.5 text-[11px] text-slate-400">Core Domains</div>
              </div>
              <div className="rounded-2xl bg-white/[0.03] p-3 text-center">
                <div className="font-display text-xl font-bold text-white sm:text-2xl">
                  2028
                </div>
                <div className="mt-0.5 text-[11px] text-slate-400">B.Tech AI &amp; DS</div>
              </div>
            </div>
          </motion.div>

          {/* 6 Interests Bento Grid */}
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:col-span-7">
            {ABOUT_INTERESTS.map((item, idx) => {
              const Icon = ICON_MAP[item.icon] || Code2
              return (
                <motion.div
                  key={item.title}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.45, delay: idx * 0.06 }}
                  whileHover={{ y: -4 }}
                  className="glass-card glass-card-hover group relative overflow-hidden rounded-2xl p-5"
                >
                  <div
                    className={`pointer-events-none absolute inset-0 bg-gradient-to-br ${item.accent} opacity-0 transition-opacity duration-300 group-hover:opacity-100`}
                  />
                  <div className="relative z-10">
                    <div className="mb-3.5 inline-flex h-11 w-11 items-center justify-center rounded-xl border border-white/10 bg-white/[0.05] text-cyan-300 transition-colors group-hover:border-purple-400/40 group-hover:text-purple-300">
                      <Icon className="h-5 w-5" />
                    </div>
                    <h3 className="font-display text-base font-semibold text-white">
                      {item.title}
                    </h3>
                    <p className="mt-2 text-xs leading-relaxed text-slate-400 sm:text-sm">
                      {item.description}
                    </p>
                  </div>
                </motion.div>
              )
            })}
          </div>
        </div>
      </div>
    </section>
  )
}
