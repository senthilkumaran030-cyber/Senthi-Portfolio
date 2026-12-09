import { useEffect, useState } from 'react'
import { motion, AnimatePresence, useScroll, useSpring } from 'framer-motion'
import { Menu, X, FileText } from 'lucide-react'
import { NAV_LINKS, PROFILE } from '../data/portfolioData'

export default function Navbar({ onOpenResume }) {
  const [scrolled, setScrolled] = useState(false)
  const [activeSection, setActiveSection] = useState('home')
  const [mobileOpen, setMobileOpen] = useState(false)

  const { scrollYProgress } = useScroll()
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 30,
    restDelta: 0.001,
  })

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 28)
    }
    handleScroll()
    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  useEffect(() => {
    const sectionIds = NAV_LINKS.map((link) => link.id)
    const observers = []

    sectionIds.forEach((id) => {
      const el = document.getElementById(id)
      if (!el) return
      const observer = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              setActiveSection(id)
            }
          })
        },
        { rootMargin: '-35% 0px -55% 0px' },
      )
      observer.observe(el)
      observers.push(observer)
    })

    return () => observers.forEach((obs) => obs.disconnect())
  }, [])

  useEffect(() => {
    if (!mobileOpen) return
    const onKeyDown = (e) => {
      if (e.key === 'Escape') setMobileOpen(false)
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [mobileOpen])

  const handleNavClick = (id) => {
    setMobileOpen(false)
    const target = document.getElementById(id)
    if (target) {
      target.scrollIntoView({ behavior: 'smooth' })
    }
  }

  return (
    <>
      <header
        className={`fixed top-0 right-0 left-0 z-50 transition-all duration-300 ${
          scrolled
            ? 'border-b border-white/10 bg-[#080808]/80 py-2.5 shadow-[0_10px_40px_-15px_rgba(139,92,246,0.28)] backdrop-blur-xl'
            : 'bg-transparent py-4'
        }`}
      >
        {/* Top scroll progress indicator */}
        <motion.div
          style={{ scaleX }}
          className="absolute top-0 right-0 left-0 h-[2px] origin-left bg-gradient-to-r from-purple-500 via-violet-400 to-cyan-400"
        />

        <div className="mx-auto flex max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
          {/* Stylish SK Monogram Logo */}
          <a
            href="#home"
            onClick={(e) => {
              e.preventDefault()
              handleNavClick('home')
            }}
            className="group relative flex items-center gap-3 focus:outline-none"
            aria-label="Senthil Kumaran M Home"
          >
            <div className="relative flex h-10 w-10 items-center justify-center rounded-xl border border-purple-500/40 bg-gradient-to-br from-purple-600/25 via-[#111118] to-cyan-500/20 shadow-[0_0_20px_rgba(168,85,247,0.25)] transition-transform duration-300 group-hover:scale-105 group-hover:border-cyan-400/60">
              <span className="font-display bg-gradient-to-r from-purple-300 via-white to-cyan-300 bg-clip-text text-lg font-bold tracking-wider text-transparent">
                {PROFILE.initials}
              </span>
              <span className="absolute -right-0.5 -bottom-0.5 h-2 w-2 rounded-full bg-cyan-400 shadow-[0_0_8px_#22d3ee]" />
            </div>
            <div className="hidden sm:block">
              <span className="font-display block text-sm font-semibold tracking-wide text-white">
                {PROFILE.name}
              </span>
            </div>
          </a>

          {/* Desktop Navigation */}
          <nav
            aria-label="Primary Navigation"
            className="hidden items-center gap-1 rounded-full border border-white/10 bg-white/[0.03] px-2 py-1.5 backdrop-blur-md lg:flex"
          >
            {NAV_LINKS.map((link) => {
              const isActive = activeSection === link.id
              return (
                <a
                  key={link.id}
                  href={`#${link.id}`}
                  onClick={(e) => {
                    e.preventDefault()
                    handleNavClick(link.id)
                  }}
                  className={`relative rounded-full px-3.5 py-1.5 text-sm font-medium transition-colors duration-200 ${
                    isActive ? 'text-white' : 'text-slate-400 hover:text-white'
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="activeNavPill"
                      transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                      className="absolute inset-0 -z-10 rounded-full border border-purple-400/40 bg-gradient-to-r from-purple-600/35 to-cyan-500/25 shadow-[0_0_16px_rgba(168,85,247,0.3)]"
                    />
                  )}
                  {link.label}
                </a>
              )
            })}
          </nav>

          {/* Right CTA + Mobile Toggle */}
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={onOpenResume}
              className="hidden items-center gap-2 rounded-full border border-cyan-400/35 bg-cyan-500/10 px-4 py-2 text-xs font-semibold tracking-wide text-cyan-200 transition-all hover:border-cyan-400/70 hover:bg-cyan-500/20 hover:shadow-[0_0_20px_rgba(34,211,238,0.28)] sm:inline-flex"
            >
              <FileText className="h-3.5 w-3.5" />
              Resume
            </button>

            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
              aria-expanded={mobileOpen}
              className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-white/10 bg-white/5 text-slate-200 transition hover:border-purple-400/40 hover:text-white lg:hidden"
            >
              {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Navigation Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setMobileOpen(false)}
              className="fixed inset-0 z-40 bg-black/70 backdrop-blur-sm lg:hidden"
            />
            <motion.aside
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'spring', stiffness: 320, damping: 32 }}
              aria-label="Mobile Navigation Drawer"
              className="fixed top-0 right-0 bottom-0 z-50 flex w-72 flex-col border-l border-white/10 bg-[#0c0c12]/95 p-6 backdrop-blur-2xl lg:hidden"
            >
              <div className="mb-8 flex items-center justify-between">
                <span className="font-display bg-gradient-to-r from-purple-400 to-cyan-400 bg-clip-text text-xl font-bold text-transparent">
                  {PROFILE.initials} · Menu
                </span>
                <button
                  type="button"
                  onClick={() => setMobileOpen(false)}
                  aria-label="Close navigation menu"
                  className="rounded-lg border border-white/10 p-2 text-slate-400 hover:text-white"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>

              <div className="flex flex-col gap-2">
                {NAV_LINKS.map((link) => {
                  const isActive = activeSection === link.id
                  return (
                    <a
                      key={link.id}
                      href={`#${link.id}`}
                      onClick={(e) => {
                        e.preventDefault()
                        handleNavClick(link.id)
                      }}
                      className={`rounded-xl px-4 py-3 text-sm font-medium transition-all ${
                        isActive
                          ? 'border border-purple-500/40 bg-gradient-to-r from-purple-600/25 to-cyan-500/15 text-white'
                          : 'text-slate-300 hover:bg-white/5 hover:text-white'
                      }`}
                    >
                      {link.label}
                    </a>
                  )
                })}
              </div>

              <div className="mt-auto border-t border-white/10 pt-5">
                <button
                  type="button"
                  onClick={() => {
                    setMobileOpen(false)
                    onOpenResume()
                  }}
                  className="flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-purple-600 to-cyan-500 px-4 py-3 text-sm font-semibold text-white shadow-[0_0_24px_rgba(168,85,247,0.35)]"
                >
                  <FileText className="h-4 w-4" />
                  View Resume
                </button>
              </div>
            </motion.aside>
          </>
        )}
      </AnimatePresence>
    </>
  )
}
