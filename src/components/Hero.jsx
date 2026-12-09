import { useEffect, useState } from 'react'
import { motion } from 'framer-motion'
import {
  ArrowRight,
  FileText,
  Sparkles,
  BrainCircuit,
  Code2,
  Box,
  Database,
  Github,
  Linkedin,
  Mail,
} from 'lucide-react'
import { PROFILE } from '../data/portfolioData'

const ROTATING_ROLES = [
  'Aspiring Software Developer',
  'AI & ML Enthusiast',
  '3D Designer & Visualizer',
  'Data Analytics Explorer',
]

const FLOATING_BADGES = [
  {
    label: 'AI / ML',
    icon: BrainCircuit,
    className: '-top-3 -left-2 sm:-left-6',
    delay: 0,
    color: 'text-cyan-300 border-cyan-400/35',
  },
  {
    label: 'Python & React',
    icon: Code2,
    className: 'top-10 -right-3 sm:-right-8',
    delay: 0.8,
    color: 'text-purple-300 border-purple-400/35',
  },
  {
    label: 'Blender 3D',
    icon: Box,
    className: 'bottom-12 -left-4 sm:-left-9',
    delay: 1.4,
    color: 'text-fuchsia-300 border-fuchsia-400/35',
  },
  {
    label: 'Data Analytics',
    icon: Database,
    className: '-bottom-2 right-0 sm:-right-4',
    delay: 2.0,
    color: 'text-sky-300 border-sky-400/35',
  },
]

export default function Hero({ onOpenResume }) {
  const [roleIndex, setRoleIndex] = useState(0)

  useEffect(() => {
    const interval = setInterval(() => {
      setRoleIndex((prev) => (prev + 1) % ROTATING_ROLES.length)
    }, 2800)
    return () => clearInterval(interval)
  }, [])

  return (
    <section
      id="home"
      className="relative flex min-h-screen items-center pt-28 pb-16 sm:pt-32 sm:pb-24"
    >
      <div className="mx-auto grid w-full max-w-7xl grid-cols-1 items-center gap-14 px-4 sm:px-6 lg:grid-cols-12 lg:gap-10 lg:px-8">
        {/* Left Content Column */}
        <motion.div
          initial={{ opacity: 0, y: 28 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
          className="order-2 text-center lg:order-1 lg:col-span-7 lg:text-left"
        >
          <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-purple-500/30 bg-white/[0.04] px-4 py-1.5 text-xs font-medium text-slate-200 backdrop-blur-md">
            <Sparkles className="h-3.5 w-3.5 text-cyan-400" />
            <span>AI &amp; Data Science Student · Open to Opportunities</span>
          </div>

          <h1 className="font-display text-4xl leading-[1.1] font-bold tracking-tight text-white sm:text-5xl lg:text-6xl">
            Hi, I&apos;m{' '}
            <span className="bg-gradient-to-r from-purple-400 via-violet-300 to-cyan-400 bg-clip-text text-transparent">
              {PROFILE.name}
            </span>
          </h1>

          {/* Subtitle */}
          <p className="mt-4 text-base font-semibold tracking-wide text-slate-200 sm:text-xl">
            {PROFILE.subtitle}
          </p>

          {/* Animated Dynamic Role Pill */}
          <div className="mt-4 flex items-center justify-center gap-2.5 lg:justify-start">
            <span className="font-mono text-xs tracking-wider text-slate-400 uppercase">
              Currently exploring:
            </span>
            <motion.span
              key={roleIndex}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.35 }}
              className="inline-flex items-center gap-1.5 rounded-lg border border-cyan-400/25 bg-cyan-500/10 px-3 py-1 font-mono text-xs font-medium text-cyan-300"
            >
              <span className="h-1.5 w-1.5 rounded-full bg-cyan-400" />
              {ROTATING_ROLES[roleIndex]}
            </motion.span>
          </div>

          {/* Description */}
          <p className="mx-auto mt-6 max-w-2xl text-base leading-relaxed text-slate-400 sm:text-lg lg:mx-0">
            {PROFILE.description}
          </p>

          {/* Two Primary CTA Buttons */}
          <div className="mt-8 flex flex-wrap items-center justify-center gap-4 lg:justify-start">
            <a
              href="#projects"
              className="group inline-flex items-center gap-2.5 rounded-full bg-gradient-to-r from-purple-600 via-violet-600 to-cyan-500 px-7 py-3.5 text-sm font-semibold text-white shadow-[0_0_32px_rgba(139,92,246,0.45)] transition-all duration-300 hover:scale-[1.03] hover:shadow-[0_0_42px_rgba(56,189,248,0.5)]"
            >
              Explore My Work
              <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
            </a>

            <button
              type="button"
              onClick={onOpenResume}
              className="inline-flex items-center gap-2.5 rounded-full border border-white/15 bg-white/[0.04] px-7 py-3.5 text-sm font-semibold text-slate-100 backdrop-blur-md transition-all duration-300 hover:border-cyan-400/60 hover:bg-white/[0.08] hover:text-cyan-200 hover:shadow-[0_0_24px_rgba(34,211,238,0.22)]"
            >
              <FileText className="h-4 w-4 text-purple-400" />
              View Resume
            </button>
          </div>

          {/* Quick Social Strip */}
          <div className="mt-9 flex items-center justify-center gap-4 lg:justify-start">
            <span className="text-xs font-medium tracking-wider text-slate-500 uppercase">
              Connect
            </span>
            <div className="h-px w-8 bg-white/15" />
            <a
              href={PROFILE.github}
              target="_blank"
              rel="noreferrer"
              aria-label="GitHub Profile"
              className="rounded-xl border border-white/10 bg-white/[0.03] p-2.5 text-slate-300 transition hover:border-purple-400/50 hover:text-white hover:shadow-[0_0_16px_rgba(168,85,247,0.3)]"
            >
              <Github className="h-4 w-4" />
            </a>
            <a
              href={PROFILE.linkedin}
              target="_blank"
              rel="noreferrer"
              aria-label="LinkedIn Profile"
              className="rounded-xl border border-white/10 bg-white/[0.03] p-2.5 text-slate-300 transition hover:border-cyan-400/50 hover:text-cyan-300 hover:shadow-[0_0_16px_rgba(34,211,238,0.3)]"
            >
              <Linkedin className="h-4 w-4" />
            </a>
            <a
              href={`mailto:${PROFILE.email}`}
              aria-label="Send Email"
              className="rounded-xl border border-white/10 bg-white/[0.03] p-2.5 text-slate-300 transition hover:border-purple-400/50 hover:text-purple-300 hover:shadow-[0_0_16px_rgba(168,85,247,0.3)]"
            >
              <Mail className="h-4 w-4" />
            </a>
          </div>
        </motion.div>

        {/* Right Column: Glowing Circular Portrait + Floating Tech Icons */}
        <motion.div
          initial={{ opacity: 0, scale: 0.92 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
          className="order-1 flex justify-center lg:order-2 lg:col-span-5"
        >
          <div className="relative flex h-72 w-72 items-center justify-center sm:h-96 sm:w-96">
            {/* Ambient halo */}
            <div className="absolute inset-2 rounded-full bg-gradient-to-tr from-purple-600/35 via-indigo-500/20 to-cyan-400/35 blur-2xl" />

            {/* Outer rotating dashed tech ring */}
            <div className="orbit-spin absolute inset-0 rounded-full border border-dashed border-purple-400/35" />

            {/* Counter-rotating inner orbital ring */}
            <div className="orbit-spin-reverse absolute inset-4 rounded-full border border-cyan-400/25">
              <span className="absolute -top-1.5 left-1/2 h-3 w-3 -translate-x-1/2 rounded-full bg-cyan-400 shadow-[0_0_12px_#22d3ee]" />
              <span className="absolute -bottom-1.5 left-1/2 h-2.5 w-2.5 -translate-x-1/2 rounded-full bg-purple-400 shadow-[0_0_12px_#c084fc]" />
            </div>

            {/* Glowing Circular Profile Frame */}
            <div className="relative h-56 w-56 overflow-hidden rounded-full border-2 border-white/20 bg-[#101016] p-1.5 shadow-[0_0_45px_rgba(168,85,247,0.35)] sm:h-72 sm:w-72">
              <div className="h-full w-full overflow-hidden rounded-full bg-gradient-to-b from-purple-950/40 to-black">
                <img
                  src={PROFILE.profileImage}
                  alt="Portrait of Senthil Kumaran M"
                  fetchPriority="high"
                  className="h-full w-full object-cover object-top transition-transform duration-500 hover:scale-105"
                />
              </div>
            </div>

            {/* Floating Technology Badges */}
            {FLOATING_BADGES.map((badge) => {
              const Icon = badge.icon
              return (
                <motion.div
                  key={badge.label}
                  animate={{ y: [0, -8, 0] }}
                  transition={{
                    duration: 4,
                    repeat: Infinity,
                    ease: 'easeInOut',
                    delay: badge.delay,
                  }}
                  className={`glass-card absolute z-10 flex items-center gap-2 rounded-2xl border px-3 py-2 text-xs font-semibold shadow-lg ${badge.color} ${badge.className}`}
                >
                  <Icon className="h-4 w-4 shrink-0" />
                  <span className="whitespace-nowrap">{badge.label}</span>
                </motion.div>
              )
            })}
          </div>
        </motion.div>
      </div>
    </section>
  )
}
