'use client'

import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import SectionReveal from '@/components/UI/SectionReveal'

const galleryItems = [
  { id: 1, category: 'interior', title: 'Elegant Interior', gradient: 'from-amber-900/30 via-gold-900/20 to-charcoal-900' },
  { id: 2, category: 'food', title: 'Artful Plating', gradient: 'from-rose-900/30 via-gold-900/20 to-charcoal-900' },
  { id: 3, category: 'food', title: 'Sweet Masterpiece', gradient: 'from-gold-900/30 via-amber-900/20 to-charcoal-900' },
  { id: 4, category: 'events', title: 'Wedding Magic', gradient: 'from-pink-900/30 via-rose-900/20 to-charcoal-900' },
  { id: 5, category: 'interior', title: 'Luxury Ambiance', gradient: 'from-emerald-900/30 via-gold-900/20 to-charcoal-900' },
  { id: 6, category: 'food', title: 'Chef&apos;s Creation', gradient: 'from-orange-900/30 via-gold-900/20 to-charcoal-900' },
  { id: 7, category: 'events', title: 'Celebration Hall', gradient: 'from-gold-900/30 via-amber-900/20 to-charcoal-900' },
  { id: 8, category: 'interior', title: 'Cozy Corner', gradient: 'from-blue-900/30 via-gold-900/20 to-charcoal-900' },
]

const filters = ['all', 'interior', 'food', 'events']

export default function GallerySection() {
  const [activeFilter, setActiveFilter] = useState('all')
  const [selectedImage, setSelectedImage] = useState<number | null>(null)

  const filtered = galleryItems.filter(
    (item) => activeFilter === 'all' || item.category === activeFilter
  )

  return (
    <section id="gallery" className="relative py-32 md:py-48 overflow-hidden bg-charcoal-800/50">
      <div className="relative max-w-7xl mx-auto px-6">
        <SectionReveal>
          <div className="text-center mb-16">
            <p className="text-xs tracking-[0.3em] uppercase text-gold-500 font-medium mb-4">
              Gallery
            </p>
            <h2 className="text-4xl md:text-5xl lg:text-6xl font-serif font-bold leading-[1.1] mb-6">
              A Visual
              <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-gold-400 to-gold-300">
                Journey
              </span>
            </h2>
          </div>
        </SectionReveal>

        <SectionReveal delay={0.2}>
          <div className="flex flex-wrap gap-2 justify-center mb-12">
            {filters.map((filter) => (
              <button
                key={filter}
                onClick={() => setActiveFilter(filter)}
                className={`px-5 py-2.5 text-xs tracking-wider rounded-full transition-all capitalize ${
                  activeFilter === filter
                    ? 'bg-gold-500/20 text-gold-400 border border-gold-500/30'
                    : 'text-white/40 hover:text-white/60 border border-white/5 hover:border-white/10'
                }`}
              >
                {filter}
              </button>
            ))}
          </div>
        </SectionReveal>

        <motion.div layout className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          <AnimatePresence mode="popLayout">
            {filtered.map((item) => (
              <motion.div
                key={item.id}
                layout
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.4 }}
                className="aspect-square rounded-xl overflow-hidden cursor-pointer group"
                onClick={() => setSelectedImage(item.id)}
              >
                <div className={`w-full h-full bg-gradient-to-br ${item.gradient} relative`}>
                  <div className="absolute inset-0 bg-charcoal-900/0 group-hover:bg-charcoal-900/40 transition-colors duration-500" />
                  <div className="absolute inset-0 p-6 flex flex-col justify-end opacity-0 group-hover:opacity-100 transition-opacity duration-500">
                    <h3 className="text-lg font-serif font-semibold text-white">{item.title}</h3>
                    <p className="text-xs text-white/40 capitalize mt-1">{item.category}</p>
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>

      <AnimatePresence>
        {selectedImage && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-charcoal-900/90 backdrop-blur-xl p-6"
            onClick={() => setSelectedImage(null)}
          >
            <motion.div
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.8, opacity: 0 }}
              className="max-w-4xl w-full aspect-video rounded-2xl overflow-hidden"
              onClick={(e) => e.stopPropagation()}
            >
              <div className={`w-full h-full bg-gradient-to-br ${
                galleryItems.find(i => i.id === selectedImage)?.gradient
              }`}>
                <div className="w-full h-full flex items-center justify-center">
                  <div className="text-center">
                    <div className="text-4xl font-serif text-gold-500/30 mb-4">
                      {galleryItems.find(i => i.id === selectedImage)?.title}
                    </div>
                    <button
                      onClick={() => setSelectedImage(null)}
                      className="px-6 py-2 border border-white/10 rounded-full text-xs tracking-wider text-white/40 hover:text-white/60 transition-colors"
                    >
                      Close
                    </button>
                  </div>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  )
}
