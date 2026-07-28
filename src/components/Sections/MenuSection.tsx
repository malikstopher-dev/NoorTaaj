'use client'

import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import SectionReveal from '@/components/UI/SectionReveal'
import GlassCard from '@/components/UI/GlassCard'
import { menuItems } from '@/lib/utils'

const categories = [
  { id: 'all', label: 'All', labelFr: 'Tout' },
  { id: 'dessert', label: 'Desserts', labelFr: 'Desserts' },
  { id: 'snack', label: 'Snacks', labelFr: 'Collations' },
  { id: 'main', label: 'Main Courses', labelFr: 'Plats Principaux' },
  { id: 'pastry', label: 'Pastries', labelFr: 'Pâtisseries' },
]

const cuisines = [
  { id: 'all', label: 'All Cuisines' },
  { id: 'indian', label: 'Indian' },
  { id: 'european', label: 'European' },
  { id: 'congolese', label: 'Congolese' },
]

export default function MenuSection() {
  const [activeCategory, setActiveCategory] = useState('all')
  const [activeCuisine, setActiveCuisine] = useState('all')
  const [selectedItem, setSelectedItem] = useState<number | null>(null)

  const filtered = menuItems.filter((item) => {
    const catMatch = activeCategory === 'all' || item.category === activeCategory
    const cuiMatch = activeCuisine === 'all' || item.cuisine === activeCuisine
    return catMatch && cuiMatch
  })

  return (
    <section id="menu" className="relative py-32 md:py-48 overflow-hidden bg-charcoal-900">
      <div
        className="absolute inset-0 opacity-10"
        style={{
          background: `
            radial-gradient(ellipse at 50% 0%, rgba(212, 160, 23, 0.08) 0%, transparent 50%),
            radial-gradient(ellipse at 50% 100%, rgba(212, 160, 23, 0.05) 0%, transparent 50%)
          `,
        }}
      />

      <div className="relative max-w-7xl mx-auto px-6">
        <SectionReveal>
          <div className="text-center mb-16">
            <p className="text-xs tracking-[0.3em] uppercase text-gold-500 font-medium mb-4">
              Our Menu
            </p>
            <h2 className="text-4xl md:text-5xl lg:text-6xl font-serif font-bold leading-[1.1] mb-6">
              A Culinary
              <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-gold-400 to-gold-300">
                Masterpiece
              </span>
            </h2>
          </div>
        </SectionReveal>

        <SectionReveal delay={0.2}>
          <div className="flex flex-wrap gap-2 justify-center mb-4">
            {categories.map((cat) => (
              <button
                key={cat.id}
                onClick={() => setActiveCategory(cat.id)}
                className={`px-5 py-2.5 text-xs tracking-wider rounded-full transition-all ${
                  activeCategory === cat.id
                    ? 'bg-gold-500/20 text-gold-400 border border-gold-500/30'
                    : 'text-white/40 hover:text-white/60 border border-white/5 hover:border-white/10'
                }`}
              >
                {cat.label}
              </button>
            ))}
          </div>

          <div className="flex flex-wrap gap-2 justify-center mb-12">
            {cuisines.map((cui) => (
              <button
                key={cui.id}
                onClick={() => setActiveCuisine(cui.id)}
                className={`px-4 py-1.5 text-[10px] tracking-wider rounded-full transition-all ${
                  activeCuisine === cui.id
                    ? 'text-gold-400 bg-gold-500/10'
                    : 'text-white/20 hover:text-white/40'
                }`}
              >
                {cui.label}
              </button>
            ))}
          </div>
        </SectionReveal>

        <motion.div layout className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          <AnimatePresence mode="popLayout">
            {filtered.map((item, i) => (
              <motion.div
                key={item.id}
                layout
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.4, delay: i * 0.05 }}
              >
                <GlassCard
                  hover3D
                  glow={item.chefPick}
                  className="cursor-pointer h-full"
                  borderColor={item.chefPick ? 'rgba(212, 160, 23, 0.15)' : 'rgba(255,255,255,0.06)'}
                >
                  <div
                    className="p-6 h-full flex flex-col"
                    onClick={() => setSelectedItem(selectedItem === item.id ? null : item.id)}
                  >
                    <div className="flex items-start justify-between mb-3">
                      <h3 className="text-lg font-serif font-semibold text-white group-hover:text-gold-400 transition-colors">
                        {item.name}
                      </h3>
                      <span className="text-gold-400 text-sm font-medium whitespace-nowrap ml-4">
                        {item.price.toLocaleString()} CDF
                      </span>
                    </div>

                    <p className="text-sm text-white/40 font-light flex-1">
                      {item.description}
                    </p>

                    <div className="flex items-center gap-2 mt-4">
                      {item.chefPick && (
                        <span className="text-[10px] tracking-wider text-gold-500 bg-gold-500/10 px-2.5 py-1 rounded-full">
                          Chef&apos;s Pick
                        </span>
                      )}
                      <span className="text-[10px] tracking-wider text-white/20 uppercase">
                        {item.cuisine}
                      </span>
                    </div>

                    <AnimatePresence>
                      {selectedItem === item.id && (
                        <motion.div
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: 'auto', opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          transition={{ duration: 0.3 }}
                          className="overflow-hidden"
                        >
                          <div className="pt-4 mt-4 border-t border-white/5">
                            <p className="text-xs tracking-wider text-gold-400/60 mb-2">Ingredients</p>
                            <div className="flex flex-wrap gap-1.5">
                              {item.ingredients.map((ing) => (
                                <span
                                  key={ing}
                                  className="text-[10px] text-white/30 bg-white/5 px-2 py-1 rounded-full"
                                >
                                  {ing}
                                </span>
                              ))}
                            </div>
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                </GlassCard>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  )
}
