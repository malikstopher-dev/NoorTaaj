'use client'

import { motion } from 'framer-motion'
import SectionReveal from '@/components/UI/SectionReveal'

export default function StorySection() {
  return (
    <section id="story" className="relative py-32 md:py-48 overflow-hidden bg-charcoal-900">
      <div
        className="absolute inset-0 opacity-10"
        style={{
          background: `
            radial-gradient(ellipse at 20% 50%, rgba(212, 160, 23, 0.1) 0%, transparent 50%),
            radial-gradient(ellipse at 80% 50%, rgba(212, 160, 23, 0.05) 0%, transparent 50%)
          `,
        }}
      />

      <div className="relative max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24 items-center">
          <SectionReveal direction="left" delay={0.2}>
            <div className="relative">
              <div className="aspect-[4/5] rounded-2xl overflow-hidden relative">
                <div className="absolute inset-0 bg-gradient-to-br from-gold-500/10 to-transparent" />
                <div
                  className="w-full h-full bg-gradient-to-br from-charcoal-800 via-charcoal-800 to-gold-900/20"
                  style={{
                    backgroundImage: `
                      radial-gradient(circle at 30% 20%, rgba(212, 160, 23, 0.05) 0%, transparent 50%),
                      radial-gradient(circle at 70% 80%, rgba(212, 160, 23, 0.03) 0%, transparent 50%)
                    `,
                  }}
                />
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="text-center">
                    <div className="text-7xl md:text-8xl font-serif font-bold text-transparent bg-clip-text bg-gradient-to-r from-gold-500/30 to-gold-300/20">
                      NTV
                    </div>
                    <p className="text-xs tracking-[0.3em] text-gold-500/30 mt-2 uppercase">
                      Est. 2024
                    </p>
                  </div>
                </div>
              </div>

              <div className="absolute -bottom-6 -right-6 w-32 h-32 rounded-full bg-gold-500/5 blur-3xl" />
              <div className="absolute -top-6 -left-6 w-40 h-40 rounded-full bg-gold-500/5 blur-3xl" />
            </div>
          </SectionReveal>

          <SectionReveal direction="right" delay={0.4}>
            <div className="space-y-6">
              <div className="space-y-2">
                <p className="text-xs tracking-[0.3em] uppercase text-gold-500 font-medium">
                  Our Story
                </p>
                <h2 className="text-4xl md:text-5xl lg:text-6xl font-serif font-bold leading-[1.1]">
                  A Journey of
                  <br />
                  <span className="text-transparent bg-clip-text bg-gradient-to-r from-gold-400 to-gold-300">
                    Flavors & Heritage
                  </span>
                </h2>
              </div>

              <div className="space-y-4 text-white/40 font-light leading-relaxed text-base md:text-lg">
                <p>
                  Nestled in the heart of Kinshasa, NOORTAAJ VILLAGE was born from a passion
                  for bringing together the world&apos;s most cherished culinary traditions under one
                  elegant roof.
                </p>
                <p>
                  Our founders envisioned a place where the rich spices of India, the delicate
                  pastries of Europe, and the vibrant soul of Congolese cuisine could coexist
                  in perfect harmony.
                </p>
                <p>
                  Every dish we serve tells a story — of generations of craftsmanship, of
                  ingredients sourced from the finest markets, and of a commitment to
                  excellence that defines everything we do.
                </p>
              </div>

              <div className="grid grid-cols-3 gap-8 pt-6">
                {[
                  { number: "50+", label: "Signature Dishes" },
                  { number: "3", label: "Cuisines" },
                  { number: "4.9", label: "Rating" },
                ].map((stat) => (
                  <div key={stat.label}>
                    <div className="text-2xl md:text-3xl font-serif font-bold text-gold-400">
                      {stat.number}
                    </div>
                    <div className="text-xs text-white/30 tracking-wider mt-1 font-light">
                      {stat.label}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </SectionReveal>
        </div>
      </div>

      <motion.div
        className="absolute top-1/2 left-0 -translate-y-1/2 -translate-x-1/2 w-96 h-96 rounded-full bg-gold-500/5 blur-3xl"
        animate={{ scale: [1, 1.1, 1], rotate: [0, 180, 360] }}
        transition={{ duration: 20, repeat: Infinity, ease: 'linear' }}
      />
    </section>
  )
}
