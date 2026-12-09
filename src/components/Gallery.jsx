import { useEffect, useRef, useState } from 'react'
import { motion } from 'framer-motion'
import { Expand, Sparkles, X } from 'lucide-react'
import SectionHeader from './SectionHeader'
import { GALLERY_ITEMS } from '../data/portfolioData'

export default function Gallery() {
  const [activeItem, setActiveItem] = useState(null)
  const dialogRef = useRef(null)

  useEffect(() => {
    const dialog = dialogRef.current
    if (!dialog) return
    if (activeItem && !dialog.open) {
      dialog.showModal()
    } else if (!activeItem && dialog.open) {
      dialog.close()
    }
  }, [activeItem])

  return (
    <section id="gallery" className="relative py-24 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="3D & Visual Showcase"
          title="Creative"
          highlight="Gallery"
          subtitle="Exploring futuristic 3D design, Blender lighting studies, AR/VR spatial visualization, and motion aesthetics."
        />

        <div className="grid grid-cols-1 gap-7 md:grid-cols-3">
          {GALLERY_ITEMS.map((item, idx) => (
            <motion.button
              key={item.id}
              type="button"
              onClick={() => setActiveItem(item)}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
              whileHover={{ y: -6 }}
              className="glass-card glass-card-hover group relative flex flex-col overflow-hidden rounded-3xl text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400"
            >
              <div className="relative aspect-[4/3] w-full overflow-hidden bg-black">
                <img
                  src={item.image}
                  alt={item.title}
                  loading="lazy"
                  className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0b0b12] via-transparent to-black/20" />
                <span className="absolute top-4 right-4 inline-flex h-9 w-9 items-center justify-center rounded-full border border-white/20 bg-black/60 text-white opacity-80 backdrop-blur-md transition group-hover:border-cyan-400 group-hover:opacity-100">
                  <Expand className="h-4 w-4" />
                </span>
              </div>

              <div className="flex flex-1 flex-col p-6">
                <div className="inline-flex items-center gap-1.5 font-mono text-[11px] font-medium tracking-wider text-cyan-300 uppercase">
                  <Sparkles className="h-3 w-3" />
                  {item.category}
                </div>
                <h3 className="font-display mt-1.5 text-lg font-bold text-white">
                  {item.title}
                </h3>
                <p className="mt-2 flex-1 text-xs leading-relaxed text-slate-400 sm:text-sm">
                  {item.description}
                </p>

                <div className="mt-4 flex flex-wrap gap-1.5">
                  {item.tools.map((tool) => (
                    <span
                      key={tool}
                      className="font-mono rounded-md border border-white/10 bg-white/[0.04] px-2.5 py-0.5 text-[10px] text-slate-300"
                    >
                      {tool}
                    </span>
                  ))}
                </div>
              </div>
            </motion.button>
          ))}
        </div>
      </div>

      {/* Lightbox Preview Dialog */}
      <dialog
        ref={dialogRef}
        onClose={() => setActiveItem(null)}
        onClick={(e) => {
          if (e.target === dialogRef.current) setActiveItem(null)
        }}
        className="portfolio-dialog m-auto w-[min(94vw,52rem)] rounded-3xl border border-white/15 bg-[#0c0c12] p-0 text-slate-100 shadow-[0_30px_90px_rgba(0,0,0,0.9)]"
      >
        {activeItem && (
          <div className="overflow-hidden rounded-3xl">
            <div className="relative aspect-[16/10] w-full bg-black">
              <img
                src={activeItem.image}
                alt={activeItem.title}
                className="h-full w-full object-cover"
              />
              <button
                type="button"
                onClick={() => setActiveItem(null)}
                aria-label="Close gallery preview"
                className="absolute top-4 right-4 rounded-full border border-white/20 bg-black/75 p-2 text-white backdrop-blur-md transition hover:border-cyan-400"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
            <div className="p-6 sm:p-8">
              <span className="font-mono text-xs tracking-widest text-cyan-300 uppercase">
                {activeItem.category}
              </span>
              <h3 className="font-display mt-1 text-2xl font-bold text-white">
                {activeItem.title}
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-slate-300">
                {activeItem.description}
              </p>
              <div className="mt-5 flex flex-wrap gap-2">
                {activeItem.tools.map((tool) => (
                  <span
                    key={tool}
                    className="font-mono rounded-lg border border-purple-500/30 bg-purple-500/10 px-3 py-1 text-xs text-purple-200"
                  >
                    {tool}
                  </span>
                ))}
              </div>
            </div>
          </div>
        )}
      </dialog>
    </section>
  )
}
