import { useState } from 'react'
import { motion } from 'framer-motion'
import { Cpu, Code, Globe, Wrench, Palette } from 'lucide-react'
import SectionHeader from './SectionHeader'
import { SKILL_CATEGORIES } from '../data/portfolioData'

const CATEGORY_ICONS = {
  programming: Code,
  web: Globe,
  'ai-data': Cpu,
  tools: Wrench,
  creative: Palette,
}

export default function Skills() {
  const [selectedCategory, setSelectedCategory] = useState('all')

  const visibleCategories =
    selectedCategory === 'all'
      ? SKILL_CATEGORIES
      : SKILL_CATEGORIES.filter((cat) => cat.id === selectedCategory)

  return (
    <section id="skills" className="relative py-24 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="Technical Arsenal"
          title="Skills &"
          highlight="Capabilities"
          subtitle="A growing toolkit spanning software programming, web engineering, AI & data analytics, and 3D creative production."
        />

        {/* Interactive Filter Tabs */}
        <div className="mb-12 flex flex-wrap justify-center gap-2.5">
          <button
            type="button"
            onClick={() => setSelectedCategory('all')}
            className={`rounded-full px-4 py-2 text-xs font-semibold tracking-wide transition-all sm:text-sm ${
              selectedCategory === 'all'
                ? 'bg-gradient-to-r from-purple-600 to-cyan-500 text-white shadow-[0_0_24px_rgba(139,92,246,0.4)]'
                : 'border border-white/10 bg-white/[0.03] text-slate-300 hover:border-purple-400/40 hover:text-white'
            }`}
          >
            All Categories
          </button>
          {SKILL_CATEGORIES.map((category) => {
            const Icon = CATEGORY_ICONS[category.id] || Code
            const isActive = selectedCategory === category.id
            return (
              <button
                key={category.id}
                type="button"
                onClick={() => setSelectedCategory(category.id)}
                className={`inline-flex items-center gap-2 rounded-full px-4 py-2 text-xs font-semibold tracking-wide transition-all sm:text-sm ${
                  isActive
                    ? 'bg-gradient-to-r from-purple-600 to-cyan-500 text-white shadow-[0_0_24px_rgba(139,92,246,0.4)]'
                    : 'border border-white/10 bg-white/[0.03] text-slate-300 hover:border-purple-400/40 hover:text-white'
                }`}
              >
                <Icon className="h-3.5 w-3.5" />
                {category.label}
              </button>
            )
          })}
        </div>

        {/* Category Cards Grid */}
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
          {visibleCategories.map((category, catIdx) => {
            const Icon = CATEGORY_ICONS[category.id] || Code
            const isFullWidth =
              visibleCategories.length === 1 ||
              (selectedCategory === 'all' && category.id === 'tools')

            return (
              <motion.div
                key={category.id}
                layout
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.45, delay: catIdx * 0.05 }}
                className={`glass-card glass-card-hover rounded-3xl p-6 sm:p-7 ${
                  isFullWidth ? 'lg:col-span-2' : ''
                }`}
              >
                <div className="mb-6 flex items-center justify-between gap-4 border-b border-white/10 pb-4">
                  <div className="flex items-center gap-3.5">
                    <div className="flex h-11 w-11 items-center justify-center rounded-2xl border border-purple-500/30 bg-purple-500/15 text-purple-300">
                      <Icon className="h-5 w-5" />
                    </div>
                    <div>
                      <h3 className="font-display text-lg font-bold text-white sm:text-xl">
                        {category.label}
                      </h3>
                      <p className="text-xs text-slate-400">{category.description}</p>
                    </div>
                  </div>
                  <span className="font-mono rounded-full border border-white/10 bg-white/[0.04] px-3 py-1 text-xs text-cyan-300">
                    {category.skills.length} skills
                  </span>
                </div>

                <div
                  className={`grid gap-4 ${
                    isFullWidth ? 'grid-cols-1 sm:grid-cols-2 lg:grid-cols-4' : 'grid-cols-1 sm:grid-cols-2'
                  }`}
                >
                  {category.skills.map((skill, idx) => (
                    <div
                      key={skill.name}
                      className="group rounded-2xl border border-white/[0.07] bg-white/[0.025] p-4 transition-colors hover:border-cyan-400/35 hover:bg-white/[0.04]"
                    >
                      <div className="flex items-start justify-between gap-2">
                        <div>
                          <div className="font-display text-sm font-semibold text-white">
                            {skill.name}
                          </div>
                          <div className="mt-0.5 text-[11px] text-slate-400">
                            {skill.tag}
                          </div>
                        </div>
                        <span className="font-mono rounded-md border border-purple-400/25 bg-purple-500/10 px-2 py-0.5 text-[10px] font-medium text-purple-300">
                          {skill.levelLabel}
                        </span>
                      </div>

                      {/* Animated Progress Bar */}
                      <div className="mt-3.5 h-1.5 w-full overflow-hidden rounded-full bg-white/10">
                        <motion.div
                          initial={{ width: 0 }}
                          whileInView={{ width: `${skill.percent}%` }}
                          viewport={{ once: true, amount: 0.4 }}
                          transition={{
                            duration: 0.9,
                            delay: 0.1 + idx * 0.04,
                            ease: [0.22, 1, 0.36, 1],
                          }}
                          className="h-full rounded-full bg-gradient-to-r from-purple-500 via-violet-400 to-cyan-400 shadow-[0_0_12px_rgba(56,189,248,0.5)]"
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </motion.div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
