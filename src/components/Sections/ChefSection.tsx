'use client'

import { motion } from 'framer-motion'
import SectionReveal from '@/components/UI/SectionReveal'

const specialties = [
  "Gulab Jamun",
  "Chicken Tikka Masala",
  "Chocolate Fondant",
  "Ras Malai",
  "Croissant aux Amandes",
  "Crème Brûlée",
]

export default function ChefSection() {
  return (
    <section id="chef" className="relative py-32 md:py-48 overflow-hidden bg-charcoal-800/50">
      <div
        className="absolute inset-0 opacity-10"
        style={{
          background: `
            radial-gradient(ellipse at 80% 20%, rgba(212, 160, 23, 0.08) 0%, transparent 50%),
            radial-gradient(ellipse at 20% 80%, rgba(212, 160, 23, 0.05) 0%, transparent 50%)
          `,
        }}
      />

      <div className="relative max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24 items-center">
          <SectionReveal direction="left" delay={0.2}>
            <div className="relative">
              <div className="aspect-square rounded-2xl overflow-hidden relative">
                <div className="absolute inset-0 bg-gradient-to-br from-gold-500/10 via-transparent to-charcoal-900/50" />
                <div
                  className="w-full h-full"
                  style={{
                    background: `
                      radial-gradient(circle at 40% 30%, rgba(212, 160, 23, 0.08) 0%, transparent 40%),
                      radial-gradient(circle at 60% 70%, rgba(243, 217, 138, 0.05) 0%, transparent 40%),
                      linear-gradient(135deg, #1a1a1a 0%, #0d0d0d 100%)
                    `,
                  }}
                >
                  <div className="absolute inset-0 flex items-center justify-center">
                    <div className="text-center">
                      <div className="w-32 h-32 md:w-40 md:h-40 rounded-full border-2 border-gold-500/20 mx-auto mb-4 flex items-center justify-center">
                        <div className="w-24 h-24 md:w-32 md:h-32 rounded-full bg-gradient-to-br from-gold-500/10 to-gold-500/5 flex items-center justify-center">
                          <span className="text-5xl md:text-6xl font-serif text-gold-500/40">C</span>
                        </div>
                      </div>
                      <p className="text-xs tracking-[0.3em] uppercase text-gold-500/40">
                        Master Chef
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              <div className="absolute -bottom-4 -right-4 w-24 h-24 rounded-full bg-gold-500/5 blur-2xl" />
            </div>
          </SectionReveal>

          <SectionReveal direction="right" delay={0.4}>
            <div className="space-y-8">
              <div className="space-y-2">
                <p className="text-xs tracking-[0.3em] uppercase text-gold-500 font-medium">
                  Our Chef
                </p>
                <h2 className="text-4xl md:text-5xl lg:text-6xl font-serif font-bold leading-[1.1]">
                  Artistry on
                  <br />
                  <span className="text-transparent bg-clip-text bg-gradient-to-r from-gold-400 to-gold-300">
                    Every Plate
                  </span>
                </h2>
              </div>

              <div className="space-y-4 text-white/40 font-light leading-relaxed text-base md:text-lg">
                <p>
                  At the helm of our kitchen is a master craftsman whose journey spans three
                  continents and two decades of culinary excellence.
                </p>
                <p>
                  Trained in the classical techniques of European patisserie, the vibrant
                  spices of Indian cuisine, and the soulful traditions of Congolese cooking,
                  our Chef brings a unique perspective to every dish.
                </p>
              </div>

              <div className="space-y-3">
                <p className="text-xs tracking-wider uppercase text-gold-400/60 font-medium">
                  Signature Specialties
                </p>
                <div className="grid grid-cols-2 gap-2">
                  {specialties.map((specialty) => (
                    <div
                      key={specialty}
                      className="flex items-center gap-2 text-sm text-white/40 font-light"
                    >
                      <span className="w-1 h-1 rounded-full bg-gold-500/40" />
                      {specialty}
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </SectionReveal>
        </div>
      </div>
    </section>
  )
}
