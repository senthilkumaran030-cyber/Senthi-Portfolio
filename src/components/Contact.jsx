import { useState } from 'react'
import { motion } from 'framer-motion'
import {
  Mail,
  Linkedin,
  Github,
  Send,
  Copy,
  Check,
  ArrowUpRight,
  CheckCircle2,
  AlertCircle,
  Loader2,
} from 'lucide-react'
import SectionHeader from './SectionHeader'
import { PROFILE } from '../data/portfolioData'

const INITIAL_FORM = {
  name: '',
  email: '',
  subject: '',
  message: '',
}

export default function Contact() {
  const [form, setForm] = useState(INITIAL_FORM)
  const [status, setStatus] = useState({ type: 'idle', message: '' })
  const [copied, setCopied] = useState(false)

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email)
      setCopied(true)
      setTimeout(() => setCopied(false), 2200)
    } catch {
      window.location.href = `mailto:${PROFILE.email}`
    }
  }

  const handleChange = (e) => {
    const { name, value } = e.target
    setForm((prev) => ({ ...prev, [name]: value }))
  }

  const buildMailtoHref = () => {
    const subject = encodeURIComponent(form.subject || 'Portfolio Inquiry')
    const body = encodeURIComponent(
      `Hi Senthil,\n\nName: ${form.name}\nEmail: ${form.email}\n\n${form.message}`,
    )
    return `mailto:${PROFILE.email}?subject=${subject}&body=${body}`
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    if (!form.name.trim() || !form.email.trim() || !form.subject.trim() || !form.message.trim()) {
      setStatus({
        type: 'error',
        message: 'Please fill in all fields before sending your message.',
      })
      return
    }

    setStatus({ type: 'submitting', message: 'Sending your message...' })

    try {
      const response = await fetch(`https://formsubmit.co/ajax/${PROFILE.email}`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify({
          name: form.name,
          email: form.email,
          _subject: `[Portfolio] ${form.subject}`,
          message: form.message,
          _template: 'table',
        }),
      })

      if (response.ok) {
        setStatus({
          type: 'success',
          message:
            'Message sent successfully! Thank you for reaching out — Senthil will get back to you soon.',
        })
        setForm(INITIAL_FORM)
      } else {
        throw new Error('Submission service returned an error')
      }
    } catch {
      setStatus({
        type: 'fallback',
        message:
          'Direct web delivery could not complete right now. Click below to open your email app with your message pre-filled.',
      })
    }
  }

  return (
    <section id="contact" className="relative py-24 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="Get In Touch"
          title="Let's Build"
          highlight="Together"
          subtitle="Have an AI project, software collaboration, 3D visualization idea, or internship opportunity? Drop a message anytime."
        />

        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
          {/* Left: Direct Contact & Social Cards */}
          <motion.div
            initial={{ opacity: 0, x: -24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.5 }}
            className="space-y-5 lg:col-span-5"
          >
            {/* Email Card */}
            <div className="glass-card glass-card-hover rounded-3xl p-6">
              <div className="flex items-start justify-between gap-3">
                <div className="flex items-center gap-3.5">
                  <div className="flex h-11 w-11 items-center justify-center rounded-2xl border border-purple-500/35 bg-purple-500/15 text-purple-300">
                    <Mail className="h-5 w-5" />
                  </div>
                  <div>
                    <div className="text-xs font-medium tracking-wider text-slate-400 uppercase">
                      Email Address
                    </div>
                    <a
                      href={`mailto:${PROFILE.email}`}
                      className="mt-0.5 block text-sm font-semibold break-all text-white transition hover:text-cyan-300"
                    >
                      {PROFILE.email}
                    </a>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={handleCopyEmail}
                  aria-label="Copy email address"
                  className="inline-flex shrink-0 items-center gap-1.5 rounded-xl border border-white/10 bg-white/[0.04] px-3 py-2 text-xs font-medium text-slate-300 transition hover:border-cyan-400/50 hover:text-cyan-200"
                >
                  {copied ? (
                    <>
                      <Check className="h-3.5 w-3.5 text-emerald-400" />
                      Copied
                    </>
                  ) : (
                    <>
                      <Copy className="h-3.5 w-3.5" />
                      Copy
                    </>
                  )}
                </button>
              </div>
            </div>

            {/* LinkedIn Card */}
            <a
              href={PROFILE.linkedin}
              target="_blank"
              rel="noreferrer"
              className="glass-card glass-card-hover group flex items-center justify-between rounded-3xl p-6"
            >
              <div className="flex items-center gap-3.5">
                <div className="flex h-11 w-11 items-center justify-center rounded-2xl border border-cyan-400/30 bg-cyan-500/15 text-cyan-300">
                  <Linkedin className="h-5 w-5" />
                </div>
                <div>
                  <div className="text-xs font-medium tracking-wider text-slate-400 uppercase">
                    LinkedIn Profile
                  </div>
                  <div className="mt-0.5 text-sm font-semibold text-white group-hover:text-cyan-300">
                    Senthil Kumaran M
                  </div>
                </div>
              </div>
              <ArrowUpRight className="h-5 w-5 text-slate-400 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-cyan-300" />
            </a>

            {/* GitHub Card */}
            <a
              href={PROFILE.github}
              target="_blank"
              rel="noreferrer"
              className="glass-card glass-card-hover group flex items-center justify-between rounded-3xl p-6"
            >
              <div className="flex items-center gap-3.5">
                <div className="flex h-11 w-11 items-center justify-center rounded-2xl border border-purple-500/30 bg-purple-500/15 text-purple-300">
                  <Github className="h-5 w-5" />
                </div>
                <div>
                  <div className="text-xs font-medium tracking-wider text-slate-400 uppercase">
                    GitHub Profile
                  </div>
                  <div className="mt-0.5 text-sm font-semibold text-white group-hover:text-purple-300">
                    @senthilkumaran030-cyber
                  </div>
                </div>
              </div>
              <ArrowUpRight className="h-5 w-5 text-slate-400 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-purple-300" />
            </a>

            {/* Quick Social Icons Row */}
            <div className="glass-card flex items-center justify-between rounded-2xl px-6 py-4">
              <span className="text-xs font-medium tracking-wider text-slate-400 uppercase">
                Social Channels
              </span>
              <div className="flex items-center gap-2.5">
                <a
                  href={`mailto:${PROFILE.email}`}
                  aria-label="Email Senthil"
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
              </div>
            </div>
          </motion.div>

          {/* Right: Interactive Contact Form */}
          <motion.div
            initial={{ opacity: 0, x: 24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.5 }}
            className="glass-card rounded-3xl p-6 sm:p-8 lg:col-span-7"
          >
            <h3 className="font-display text-xl font-bold text-white sm:text-2xl">
              Send a Direct Message
            </h3>
            <p className="mt-1.5 text-xs text-slate-400 sm:text-sm">
              Fill out the form below and your inquiry will be routed directly to{' '}
              <span className="text-cyan-300">{PROFILE.email}</span>.
            </p>

            <form onSubmit={handleSubmit} className="mt-6 space-y-5" noValidate>
              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="contact-name"
                    className="mb-2 block text-xs font-semibold tracking-wider text-slate-300 uppercase"
                  >
                    Name
                  </label>
                  <input
                    id="contact-name"
                    name="name"
                    type="text"
                    required
                    value={form.name}
                    onChange={handleChange}
                    placeholder="Your full name"
                    autoComplete="name"
                    className="w-full rounded-xl border border-white/10 bg-white/[0.04] px-4 py-3 text-sm text-white placeholder-slate-500 transition outline-none focus:border-cyan-400/70 focus:bg-white/[0.06] focus:shadow-[0_0_20px_rgba(34,211,238,0.16)]"
                  />
                </div>

                <div>
                  <label
                    htmlFor="contact-email"
                    className="mb-2 block text-xs font-semibold tracking-wider text-slate-300 uppercase"
                  >
                    Email
                  </label>
                  <input
                    id="contact-email"
                    name="email"
                    type="email"
                    required
                    value={form.email}
                    onChange={handleChange}
                    placeholder="you@example.com"
                    autoComplete="email"
                    className="w-full rounded-xl border border-white/10 bg-white/[0.04] px-4 py-3 text-sm text-white placeholder-slate-500 transition outline-none focus:border-cyan-400/70 focus:bg-white/[0.06] focus:shadow-[0_0_20px_rgba(34,211,238,0.16)]"
                  />
                </div>
              </div>

              <div>
                <label
                  htmlFor="contact-subject"
                  className="mb-2 block text-xs font-semibold tracking-wider text-slate-300 uppercase"
                >
                  Subject
                </label>
                <input
                  id="contact-subject"
                  name="subject"
                  type="text"
                  required
                  value={form.subject}
                  onChange={handleChange}
                  placeholder="Project collaboration, internship, or inquiry"
                  className="w-full rounded-xl border border-white/10 bg-white/[0.04] px-4 py-3 text-sm text-white placeholder-slate-500 transition outline-none focus:border-purple-400/70 focus:bg-white/[0.06] focus:shadow-[0_0_20px_rgba(168,85,247,0.16)]"
                />
              </div>

              <div>
                <label
                  htmlFor="contact-message"
                  className="mb-2 block text-xs font-semibold tracking-wider text-slate-300 uppercase"
                >
                  Message
                </label>
                <textarea
                  id="contact-message"
                  name="message"
                  rows={5}
                  required
                  value={form.message}
                  onChange={handleChange}
                  placeholder="Tell me about your idea, timeline, or how we can collaborate..."
                  className="w-full resize-none rounded-xl border border-white/10 bg-white/[0.04] px-4 py-3 text-sm text-white placeholder-slate-500 transition outline-none focus:border-purple-400/70 focus:bg-white/[0.06] focus:shadow-[0_0_20px_rgba(168,85,247,0.16)]"
                />
              </div>

              {/* Status Feedback Banner */}
              {status.type !== 'idle' && (
                <div
                  role="status"
                  className={`flex flex-col gap-2 rounded-2xl border p-4 text-xs sm:text-sm ${
                    status.type === 'success'
                      ? 'border-emerald-500/40 bg-emerald-500/10 text-emerald-200'
                      : status.type === 'error'
                        ? 'border-rose-500/40 bg-rose-500/10 text-rose-200'
                        : status.type === 'fallback'
                          ? 'border-amber-500/40 bg-amber-500/10 text-amber-200'
                          : 'border-cyan-500/40 bg-cyan-500/10 text-cyan-200'
                  }`}
                >
                  <div className="flex items-center gap-2.5">
                    {status.type === 'success' && <CheckCircle2 className="h-4 w-4 shrink-0" />}
                    {(status.type === 'error' || status.type === 'fallback') && (
                      <AlertCircle className="h-4 w-4 shrink-0" />
                    )}
                    {status.type === 'submitting' && (
                      <Loader2 className="h-4 w-4 shrink-0 animate-spin" />
                    )}
                    <span>{status.message}</span>
                  </div>
                  {status.type === 'fallback' && (
                    <a
                      href={buildMailtoHref()}
                      className="inline-flex w-fit items-center gap-1.5 rounded-lg bg-amber-400/20 px-3 py-1.5 font-semibold text-amber-100 hover:bg-amber-400/30"
                    >
                      <Mail className="h-3.5 w-3.5" />
                      Open Email Client
                    </a>
                  )}
                </div>
              )}

              <button
                type="submit"
                disabled={status.type === 'submitting'}
                className="inline-flex w-full items-center justify-center gap-2.5 rounded-xl bg-gradient-to-r from-purple-600 via-violet-600 to-cyan-500 px-6 py-3.5 text-sm font-semibold text-white shadow-[0_0_28px_rgba(139,92,246,0.4)] transition hover:scale-[1.01] hover:shadow-[0_0_38px_rgba(56,189,248,0.45)] disabled:cursor-not-allowed disabled:opacity-60"
              >
                {status.type === 'submitting' ? (
                  <>
                    <Loader2 className="h-4 w-4 animate-spin" />
                    Sending...
                  </>
                ) : (
                  <>
                    <Send className="h-4 w-4" />
                    Send Message
                  </>
                )}
              </button>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
