'use client'

import { motion } from 'framer-motion'
import SectionReveal from '@/components/UI/SectionReveal'
import GlassCard from '@/components/UI/GlassCard'
import MagneticButton from '@/components/UI/MagneticButton'
import { events } from '@/lib/utils'

export default function EventsSection() {
  return (
    <section id="events" className="relative py-32 md:py-48 overflow-hidden bg-charcoal-900">
      <div
        className="absolute inset-0 opacity-10"
        style={{
          background: `
            radial-gradient(ellipse at 30% 50%, rgba(212, 160, 23, 0.08) 0%, transparent 50%),
            radial-gradient(ellipse at 70% 50%, rgba(212, 160, 23, 0.05) 0%, transparent 50%)
          `,
        }}
      />

      <div className="relative max-w-7xl mx-auto px-6">
        <SectionReveal>
          <div className="text-center mb-20">
            <p className="text-xs tracking-[0.3em] uppercase text-gold-500 font-medium mb-4">
              Celebrate with Us
            </p>
            <h2 className="text-4xl md:text-5xl lg:text-6xl font-serif font-bold leading-[1.1] mb-6">
              Extraordinary
              <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-gold-400 to-gold-300">
                Celebrations
              </span>
            </h2>
            <p className="text-white/40 max-w-2xl mx-auto font-light text-base md:text-lg">
              From intimate gatherings to grand celebrations, every event is crafted to perfection
            </p>
          </div>
        </SectionReveal>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {events.map((event, i) => (
            <SectionReveal key={event.id} delay={i * 0.15}>
              <GlassCard hover3D glow className="group cursor-pointer h-full">
                <div className="p-8 flex flex-col h-full">
                  <div className="aspect-video rounded-xl overflow-hidden mb-6 relative">
                    <div className={`w-full h-full bg-gradient-to-br ${
                      i === 0 ? 'from-rose-900/40 via-gold-900/20 to-rose-900/40' :
                      i === 1 ? 'from-amber-900/40 via-gold-900/20 to-amber-900/40' :
                      'from-emerald-900/40 via-gold-900/20 to-emerald-900/40'
                    } transition-transform duration-700 group-hover:scale-110`}>
                      <div className="absolute inset-0 flex items-center justify-center">
                        <motion.div
                          className="w-16 h-16 rounded-full border border-gold-500/20 flex items-center justify-center"
                          animate={{ scale: [1, 1.15, 1] }}
                          transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut', delay: i * 0.3 }}
                        >
                          <div className="w-8 h-8 rounded-full bg-gold-500/10" />
                        </motion.div>
                      </div>
                    </div>
                  </div>

                  <h3 className="text-xl font-serif font-semibold text-white group-hover:text-gold-400 transition-colors mb-3">
                    {event.title}
                  </h3>
                  <p className="text-sm text-white/40 font-light mb-4 flex-1">
                    {event.description}
                  </p>

                  <div className="flex items-center justify-between mt-auto pt-4 border-t border-white/5">
                    <span className="text-xs text-white/30">
                      Up to {event.capacity}
                    </span>
                    <span className="text-xs text-gold-400 group-hover:translate-x-1 transition-transform">
                      Inquire →
                    </span>
                  </div>
                </div>
              </GlassCard>
            </SectionReveal>
          ))}
        </div>

        <SectionReveal delay={0.4}>
          <div className="text-center mt-16">
            <MagneticButton
              href="https://wa.me/243827000299"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-8 py-3.5 bg-gold-500/90 hover:bg-gold-500 text-charcoal-900 text-sm tracking-wider font-medium rounded-full transition-all"
            >
              Plan Your Event
            </MagneticButton>
          </div>
        </SectionReveal>
      </div>
    </section>
  )
}
