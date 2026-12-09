import { useEffect, useRef } from 'react'
import { Download, ExternalLink, FileText, X } from 'lucide-react'
import { PROFILE } from '../data/portfolioData'

export default function ResumeModal({ open, onClose }) {
  const dialogRef = useRef(null)

  useEffect(() => {
    const dialog = dialogRef.current
    if (!dialog) return
    if (open && !dialog.open) {
      dialog.showModal()
    } else if (!open && dialog.open) {
      dialog.close()
    }
  }, [open])

  return (
    <dialog
      ref={dialogRef}
      onClose={onClose}
      onClick={(e) => {
        if (e.target === dialogRef.current) onClose()
      }}
      className="portfolio-dialog m-auto w-[min(95vw,64rem)] overflow-hidden rounded-3xl border border-white/15 bg-[#0c0c12] p-0 text-slate-100 shadow-[0_30px_90px_rgba(0,0,0,0.9)]"
    >
      {open && (
        <div className="flex flex-col">
          {/* Modal Top Bar */}
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/10 bg-[#101018] px-5 py-4 sm:px-6">
            <div className="flex items-center gap-3">
              <div className="flex h-9 w-9 items-center justify-center rounded-xl border border-purple-500/35 bg-purple-500/15 text-purple-300">
                <FileText className="h-4 w-4" />
              </div>
              <div>
                <h3 className="font-display text-sm font-bold text-white sm:text-base">
                  {PROFILE.name} — Resume
                </h3>
                <p className="font-mono text-[11px] text-slate-400">
                  {PROFILE.resumeFileName}
                </p>
              </div>
            </div>

            <div className="flex items-center gap-2.5">
              <a
                href={PROFILE.resumeUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-xl border border-white/15 bg-white/[0.04] px-3.5 py-2 text-xs font-semibold text-slate-200 transition hover:border-cyan-400/50 hover:text-cyan-200"
              >
                <ExternalLink className="h-3.5 w-3.5" />
                <span className="hidden sm:inline">Open in New Tab</span>
              </a>

              <a
                href={PROFILE.resumeUrl}
                download={PROFILE.resumeFileName}
                className="inline-flex items-center gap-1.5 rounded-xl bg-gradient-to-r from-purple-600 to-cyan-500 px-3.5 py-2 text-xs font-semibold text-white shadow-[0_0_20px_rgba(139,92,246,0.35)] transition hover:brightness-110"
              >
                <Download className="h-3.5 w-3.5" />
                <span>Download PDF</span>
              </a>

              <button
                type="button"
                onClick={onClose}
                aria-label="Close resume viewer"
                className="rounded-xl border border-white/15 bg-white/[0.04] p-2 text-slate-300 transition hover:border-purple-400/50 hover:text-white"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
          </div>

          {/* Embedded PDF Viewer */}
          <div className="h-[75vh] w-full bg-[#12121a]">
            <iframe
              src={PROFILE.resumeUrl}
              title={`${PROFILE.name} Resume PDF`}
              className="h-full w-full border-0"
            />
          </div>
        </div>
      )}
    </dialog>
  )
}
