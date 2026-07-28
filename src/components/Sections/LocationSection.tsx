'use client'

import SectionReveal from '@/components/UI/SectionReveal'
import GlassCard from '@/components/UI/GlassCard'
import MagneticButton from '@/components/UI/MagneticButton'

export default function LocationSection() {
  return (
    <section className="relative py-32 md:py-48 overflow-hidden bg-charcoal-900">
      <div
        className="absolute inset-0 opacity-10"
        style={{
          background: `
            radial-gradient(ellipse at 20% 50%, rgba(212, 160, 23, 0.05) 0%, transparent 50%),
            radial-gradient(ellipse at 80% 50%, rgba(212, 160, 23, 0.03) 0%, transparent 50%)
          `,
        }}
      />

      <div className="relative max-w-7xl mx-auto px-6">
        <SectionReveal>
          <div className="text-center mb-16">
            <p className="text-xs tracking-[0.3em] uppercase text-gold-500 font-medium mb-4">
              Visit Us
            </p>
            <h2 className="text-4xl md:text-5xl lg:text-6xl font-serif font-bold leading-[1.1] mb-6">
              Find Your
              <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-gold-400 to-gold-300">
                Way to NTV
              </span>
            </h2>
          </div>
        </SectionReveal>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-start">
          <SectionReveal direction="left" delay={0.2}>
            <GlassCard glow className="overflow-hidden">
              <div className="aspect-[16/9] bg-gradient-to-br from-charcoal-800 via-charcoal-800 to-gold-900/20 rounded-t-2xl flex items-center justify-center relative">
                <div
                  className="absolute inset-0 opacity-10"
                  style={{
                    background: `
                      radial-gradient(circle at 30% 40%, rgba(212, 160, 23, 0.1) 0%, transparent 50%),
                      radial-gradient(circle at 70% 60%, rgba(212, 160, 23, 0.05) 0%, transparent 50%)
                    `,
                  }}
                />
                <div className="text-center relative z-10">
                  <div className="text-6xl mb-4">📍</div>
                  <p className="text-xs tracking-[0.3em] text-gold-500/40 uppercase">Kinshasa, DRC</p>
                </div>
              </div>
              <div className="p-8">
                <h3 className="text-xl font-serif font-semibold text-white mb-4">
                  CMK Hospital, Avenue Bas Congo
                </h3>
                <div className="space-y-3 text-sm text-white/40 font-light">
                  <p>
                    Located opposite CMK Hospital on Avenue Bas Congo, NOORTAAJ VILLAGE
                    is easily accessible from all parts of Kinshasa.
                  </p>
                  <div className="pt-4">
                    <MagneticButton
                      href="https://maps.google.com/?q=CMK+Hospital+Av+Bas+Congo+Kinshasa"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 px-6 py-3 bg-gold-500/90 hover:bg-gold-500 text-charcoal-900 text-xs tracking-wider font-medium rounded-full transition-all"
                    >
                      Open in Google Maps
                    </MagneticButton>
                  </div>
                </div>
              </div>
            </GlassCard>
          </SectionReveal>

          <SectionReveal direction="right" delay={0.4}>
            <div className="space-y-6">
              <div className="glass rounded-2xl p-8 border border-white/5">
                <h3 className="text-lg font-serif font-semibold text-white mb-6">Contact Information</h3>
                <div className="space-y-5">
                  {[
                    { label: 'Address', value: 'CMK Hospital, Av. Bas Congo, Opp, Kinshasa' },
                    { label: 'Phone', value: '+243 827 000 299', href: 'tel:+243827000299' },
                    { label: 'Hours', value: 'Daily: 8:00 AM - 10:00 PM' },
                    { label: 'WhatsApp', value: 'Chat with us', href: 'https://wa.me/243827000299' },
                  ].map((item) => (
                    <div key={item.label} className="flex justify-between items-center">
                      <span className="text-xs tracking-wider text-white/30">{item.label}</span>
                      {item.href ? (
                        <a
                          href={item.href}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-sm text-gold-400 hover:text-gold-300 transition-colors font-light"
                        >
                          {item.value}
                        </a>
                      ) : (
                        <span className="text-sm text-white/60 font-light">{item.value}</span>
                      )}
                    </div>
                  ))}
                </div>
              </div>

              <div className="glass rounded-2xl p-8 border border-white/5">
                <h3 className="text-lg font-serif font-semibold text-white mb-4">
                  Get Directions
                </h3>
                <p className="text-sm text-white/40 font-light mb-4">
                  We are located opposite CMK Hospital on Avenue Bas Congo. Ample parking available.
                </p>
                <div className="flex gap-2">
                  <span className="px-3 py-1.5 bg-white/5 rounded-full text-[10px] text-white/30">📍 Landmark: CMK Hospital</span>
                  <span className="px-3 py-1.5 bg-white/5 rounded-full text-[10px] text-white/30">🅿️ Free Parking</span>
                </div>
              </div>
            </div>
          </SectionReveal>
        </div>
      </div>
    </section>
  )
}
