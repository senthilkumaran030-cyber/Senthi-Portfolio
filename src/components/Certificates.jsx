import { useState } from 'react'
import { motion } from 'framer-motion'
import { Award, ShieldCheck, Cpu, Trophy, Sparkles } from 'lucide-react'
import SectionHeader from './SectionHeader'
import { CERTIFICATIONS } from '../data/portfolioData'

const CERT_CATEGORIES = [
  'All',
  'AI & Data',
  'Cloud & Security',
  '3D & Emerging Tech',
  'Competitions & Workshops',
]

function getCategoryIcon(category) {
  switch (category) {
    case 'AI & Data':
      return Sparkles
    case 'Cloud & Security':
      return ShieldCheck
    case '3D & Emerging Tech':
      return Cpu
    case 'Competitions & Workshops':
      return Trophy
    default:
      return Award
  }
}

export default function Certificates() {
  const [filter, setFilter] = useState('All')

  const items =
    filter === 'All'
      ? CERTIFICATIONS
      : CERTIFICATIONS.filter((cert) => cert.category === filter)

  return (
    <section id="certificates" className="relative py-24 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="Credentials & Milestones"
          title="Certifications &"
          highlight="Achievements"
          subtitle="Verified virtual internships, national project exhibitions, government emerging-tech programs, and technical workshops."
        />

        {/* Category Filter Pills */}
        <div className="mb-12 flex flex-wrap justify-center gap-2.5">
          {CERT_CATEGORIES.map((category) => {
            const active = filter === category
            return (
              <button
                key={category}
                type="button"
                onClick={() => setFilter(category)}
                className={`rounded-full px-4 py-2 text-xs font-semibold tracking-wide transition-all sm:text-sm ${
                  active
                    ? 'bg-gradient-to-r from-purple-600 to-cyan-500 text-white shadow-[0_0_24px_rgba(168,85,247,0.38)]'
                    : 'border border-white/10 bg-white/[0.03] text-slate-300 hover:border-cyan-400/40 hover:text-white'
                }`}
              >
                {category}
              </button>
            )
          })}
        </div>

        {/* Certificate Cards Grid */}
        <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
          {items.map((cert, idx) => {
            const Icon = getCategoryIcon(cert.category)
            return (
              <motion.div
                key={cert.id}
                layout
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.4, delay: (idx % 6) * 0.05 }}
                whileHover={{ y: -4 }}
                className="glass-card glass-card-hover group relative flex flex-col justify-between rounded-2xl p-6"
              >
                <div>
                  <div className="mb-4 flex items-center justify-between gap-2">
                    <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-purple-500/30 bg-purple-500/15 text-purple-300 transition-colors group-hover:border-cyan-400/40 group-hover:text-cyan-300">
                      <Icon className="h-5 w-5" />
                    </div>
                    <span className="font-mono rounded-full border border-cyan-400/25 bg-cyan-500/10 px-3 py-1 text-[10px] font-medium tracking-wider text-cyan-300 uppercase">
                      {cert.type}
                    </span>
                  </div>

                  <h3 className="font-display text-base leading-snug font-bold text-white sm:text-lg">
                    {cert.title}
                  </h3>
                  <p className="mt-1.5 text-xs font-semibold text-purple-300">
                    {cert.issuer}
                  </p>
                  <p className="mt-3 text-xs leading-relaxed text-slate-400 sm:text-sm">
                    {cert.description}
                  </p>
                </div>

                <div className="mt-5 flex items-center justify-between border-t border-white/10 pt-3.5 text-[11px] text-slate-500">
                  <span className="font-mono">#{String(cert.id).padStart(2, '0')}</span>
                  <span className="text-slate-400">{cert.category}</span>
                </div>
              </motion.div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
