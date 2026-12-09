import { Github, Linkedin, Mail, ArrowUp } from 'lucide-react'
import { NAV_LINKS, PROFILE } from '../data/portfolioData'

export default function Footer() {
  const year = new Date().getFullYear()

  return (
    <footer className="relative border-t border-white/10 bg-[#060609]/90 py-12 backdrop-blur-xl">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col items-center justify-between gap-8 md:flex-row">
          {/* Brand & Tagline */}
          <div className="text-center md:text-left">
            <div className="flex items-center justify-center gap-2.5 md:justify-start">
              <span className="font-display flex h-8 w-8 items-center justify-center rounded-lg border border-purple-500/40 bg-purple-500/15 text-sm font-bold text-purple-300">
                {PROFILE.initials}
              </span>
              <span className="font-display text-base font-bold text-white">
                Designed &amp; Developed by {PROFILE.name}
              </span>
            </div>
            <p className="mt-2 bg-gradient-to-r from-purple-300 via-slate-200 to-cyan-300 bg-clip-text text-sm font-medium text-transparent">
              {PROFILE.tagline}
            </p>
          </div>

          {/* Quick Links */}
          <div className="flex flex-wrap justify-center gap-x-5 gap-y-2 text-xs text-slate-400">
            {NAV_LINKS.map((link) => (
              <a
                key={link.id}
                href={`#${link.id}`}
                className="transition hover:text-cyan-300"
              >
                {link.label}
              </a>
            ))}
          </div>

          {/* Social Links & Back to Top */}
          <div className="flex items-center gap-3">
            <a
              href={`mailto:${PROFILE.email}`}
              aria-label="Email"
              className="rounded-xl border border-white/10 bg-white/[0.04] p-2.5 text-slate-300 transition hover:border-purple-400/50 hover:text-white"
            >
              <Mail className="h-4 w-4" />
            </a>
            <a
              href={PROFILE.linkedin}
              target="_blank"
              rel="noreferrer"
              aria-label="LinkedIn"
              className="rounded-xl border border-white/10 bg-white/[0.04] p-2.5 text-slate-300 transition hover:border-cyan-400/50 hover:text-cyan-300"
            >
              <Linkedin className="h-4 w-4" />
            </a>
            <a
              href={PROFILE.github}
              target="_blank"
              rel="noreferrer"
              aria-label="GitHub"
              className="rounded-xl border border-white/10 bg-white/[0.04] p-2.5 text-slate-300 transition hover:border-purple-400/50 hover:text-purple-300"
            >
              <Github className="h-4 w-4" />
            </a>
            <a
              href="#home"
              aria-label="Back to top"
              className="rounded-xl border border-cyan-400/30 bg-cyan-500/10 p-2.5 text-cyan-300 transition hover:bg-cyan-500/20"
            >
              <ArrowUp className="h-4 w-4" />
            </a>
          </div>
        </div>

        <div className="mt-8 border-t border-white/10 pt-6 text-center text-xs text-slate-500">
          &copy; {year} {PROFILE.name}. All rights reserved.
        </div>
      </div>
    </footer>
  )
}
