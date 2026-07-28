'use client'

import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'
import SectionReveal from '@/components/UI/SectionReveal'
import GlassCard from '@/components/UI/GlassCard'

const signatureDesserts = [
  {
    name: "Gulab Jamun",
    description: "Rose-scented milk solids in golden syrup",
    price: "4,500 CDF",
    gradient: "from-amber-900/40 via-rose-900/20 to-amber-900/40",
  },
  {
    name: "Chocolate Fondant",
    description: "Molten center with edible gold leaf",
    price: "7,000 CDF",
    gradient: "from-brown-900/40 via-gold-900/20 to-brown-900/40",
  },
  {
    name: "Crème Brûlée",
    description: "Classic French vanilla with caramelized top",
    price: "6,000 CDF",
    gradient: "from-yellow-900/40 via-cream-900/20 to-yellow-900/40",
  },
  {
    name: "Ras Malai",
    description: "Saffron-infused paneer dumplings",
    price: "5,000 CDF",
    gradient: "from-pink-900/40 via-rose-900/20 to-pink-900/40",
  },
  {
    name: "Jalebi",
    description: "Crispy saffron spirals, syrup-drenched",
    price: "3,500 CDF",
    gradient: "from-orange-900/40 via-amber-900/20 to-orange-900/40",
  },
  {
    name: "Tarte Tatin",
    description: "Upside-down caramelized apple tart",
    price: "6,500 CDF",
    gradient: "from-gold-900/40 via-amber-900/20 to-gold-900/40",
  },
]

export default function DessertSection() {
  return (
    <section className="relative py-32 md:py-48 overflow-hidden bg-charcoal-800/50">
      <div
        className="absolute inset-0 opacity-5"
        style={{
          background: `
            radial-gradient(ellipse at 30% 20%, rgba(212, 160, 23, 0.15) 0%, transparent 50%),
            radial-gradient(ellipse at 70% 80%, rgba(243, 217, 138, 0.1) 0%, transparent 50%)
          `,
        }}
      />

      <div className="relative max-w-7xl mx-auto px-6">
        <SectionReveal>
          <div className="text-center mb-20">
            <p className="text-xs tracking-[0.3em] uppercase text-gold-500 font-medium mb-4">
              Signature Sweets
            </p>
            <h2 className="text-4xl md:text-5xl lg:text-6xl font-serif font-bold leading-[1.1] mb-6">
              A Symphony of
              <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-gold-400 via-gold-300 to-gold-400">
                Sweet Perfection
              </span>
            </h2>
            <p className="text-white/40 max-w-2xl mx-auto font-light text-base md:text-lg">
              Each dessert is meticulously crafted to deliver an unforgettable sensory experience
            </p>
          </div>
        </SectionReveal>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {signatureDesserts.map((dessert, i) => (
            <SectionReveal key={dessert.name} delay={i * 0.1}>
              <GlassCard hover3D glow className="group cursor-pointer">
                <div className="p-8">
                  <div className="aspect-square rounded-xl overflow-hidden mb-6 relative">
                    <div className={`w-full h-full bg-gradient-to-br ${dessert.gradient} transition-transform duration-700 group-hover:scale-110`}>
                      <div className="absolute inset-0 flex items-center justify-center">
                        <motion.div
                          className="w-20 h-20 rounded-full border border-gold-500/20 flex items-center justify-center"
                          animate={{ scale: [1, 1.1, 1], opacity: [0.5, 0.8, 0.5] }}
                          transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut', delay: i * 0.2 }}
                        >
                          <div className="w-10 h-10 rounded-full bg-gold-500/10" />
                        </motion.div>
                      </div>
                    </div>
                  </div>

                  <h3 className="text-xl font-serif font-semibold text-white group-hover:text-gold-400 transition-colors mb-2">
                    {dessert.name}
                  </h3>
                  <p className="text-sm text-white/40 font-light mb-4">{dessert.description}</p>
                  <span className="text-gold-400 text-sm font-medium">{dessert.price}</span>
                </div>
              </GlassCard>
            </SectionReveal>
          ))}
        </div>
      </div>
    </section>
  )
}
