'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'
import SectionReveal from '@/components/UI/SectionReveal'
import MagneticButton from '@/components/UI/MagneticButton'

export default function ReservationSection() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    date: '',
    time: '',
    guests: '2',
    message: '',
  })
  const [submitted, setSubmitted] = useState(false)

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    setSubmitted(true)
    setTimeout(() => setSubmitted(false), 3000)
  }

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }))
  }

  return (
    <section id="reservations" className="relative py-32 md:py-48 overflow-hidden bg-charcoal-800/50">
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
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24">
          <SectionReveal direction="left" delay={0.2}>
            <div className="space-y-6">
              <div className="space-y-2">
                <p className="text-xs tracking-[0.3em] uppercase text-gold-500 font-medium">
                  Reserve Your Experience
                </p>
                <h2 className="text-4xl md:text-5xl lg:text-6xl font-serif font-bold leading-[1.1]">
                  Book Your
                  <br />
                  <span className="text-transparent bg-clip-text bg-gradient-to-r from-gold-400 to-gold-300">
                    Table
                  </span>
                </h2>
              </div>

              <div className="space-y-4 text-white/40 font-light">
                <p>
                  Join us for an unforgettable dining experience. Whether it&apos;s an intimate
                  dinner, family celebration, or business gathering, we look forward to
                  welcoming you.
                </p>

                <div className="pt-6 space-y-4">
                  <div className="flex items-start gap-4">
                    <div className="w-10 h-10 rounded-full glass flex items-center justify-center shrink-0">
                      <span className="text-gold-400 text-sm">📍</span>
                    </div>
                    <div>
                      <p className="text-sm text-white font-medium">Location</p>
                      <p className="text-xs text-white/40">CMK Hospital, Av. Bas Congo, Opp, Kinshasa</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-4">
                    <div className="w-10 h-10 rounded-full glass flex items-center justify-center shrink-0">
                      <span className="text-gold-400 text-sm">📞</span>
                    </div>
                    <div>
                      <p className="text-sm text-white font-medium">Phone</p>
                      <a href="tel:+243827000299" className="text-xs text-gold-400 hover:text-gold-300 transition-colors">+243 827 000 299</a>
                    </div>
                  </div>
                  <div className="flex items-start gap-4">
                    <div className="w-10 h-10 rounded-full glass flex items-center justify-center shrink-0">
                      <span className="text-gold-400 text-sm">🕐</span>
                    </div>
                    <div>
                      <p className="text-sm text-white font-medium">Hours</p>
                      <p className="text-xs text-white/40">Daily: 8:00 AM - 10:00 PM</p>
                    </div>
                  </div>
                </div>

                <div className="pt-4">
                  <MagneticButton
                    href="https://wa.me/243827000299"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-6 py-3 bg-gold-500/90 hover:bg-gold-500 text-charcoal-900 text-xs tracking-wider font-medium rounded-full transition-all"
                  >
                    Or Book via WhatsApp
                  </MagneticButton>
                </div>
              </div>
            </div>
          </SectionReveal>

          <SectionReveal direction="right" delay={0.4}>
            <div className="glass rounded-2xl p-8 md:p-10 border border-white/5">
              {submitted ? (
                <motion.div
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="text-center py-16"
                >
                  <div className="w-16 h-16 rounded-full bg-gold-500/20 flex items-center justify-center mx-auto mb-6">
                    <svg className="w-8 h-8 text-gold-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                  </div>
                  <h3 className="text-xl font-serif font-semibold text-white mb-2">Thank You!</h3>
                  <p className="text-sm text-white/40 font-light">We&apos;ll confirm your reservation shortly.</p>
                </motion.div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-4">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs tracking-wider text-white/40 mb-2">Name</label>
                      <input
                        type="text"
                        name="name"
                        value={formData.name}
                        onChange={handleChange}
                        required
                        className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-xl text-sm text-white placeholder-white/20 focus:outline-none focus:border-gold-500/40 transition-colors font-light"
                        placeholder="Your name"
                      />
                    </div>
                    <div>
                      <label className="block text-xs tracking-wider text-white/40 mb-2">Email</label>
                      <input
                        type="email"
                        name="email"
                        value={formData.email}
                        onChange={handleChange}
                        required
                        className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-xl text-sm text-white placeholder-white/20 focus:outline-none focus:border-gold-500/40 transition-colors font-light"
                        placeholder="your@email.com"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs tracking-wider text-white/40 mb-2">Phone</label>
                      <input
                        type="tel"
                        name="phone"
                        value={formData.phone}
                        onChange={handleChange}
                        required
                        className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-xl text-sm text-white placeholder-white/20 focus:outline-none focus:border-gold-500/40 transition-colors font-light"
                        placeholder="+243 XXX XXX XXX"
                      />
                    </div>
                    <div>
                      <label className="block text-xs tracking-wider text-white/40 mb-2">Guests</label>
                      <select
                        name="guests"
                        value={formData.guests}
                        onChange={handleChange}
                        className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-xl text-sm text-white focus:outline-none focus:border-gold-500/40 transition-colors font-light appearance-none"
                      >
                        {[1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map((n) => (
                          <option key={n} value={n} className="bg-charcoal-800">
                            {n} {n === 1 ? 'Guest' : 'Guests'}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs tracking-wider text-white/40 mb-2">Date</label>
                      <input
                        type="date"
                        name="date"
                        value={formData.date}
                        onChange={handleChange}
                        required
                        className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-xl text-sm text-white focus:outline-none focus:border-gold-500/40 transition-colors font-light [color-scheme:dark]"
                      />
                    </div>
                    <div>
                      <label className="block text-xs tracking-wider text-white/40 mb-2">Time</label>
                      <input
                        type="time"
                        name="time"
                        value={formData.time}
                        onChange={handleChange}
                        required
                        className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-xl text-sm text-white focus:outline-none focus:border-gold-500/40 transition-colors font-light [color-scheme:dark]"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs tracking-wider text-white/40 mb-2">Special Requests</label>
                    <textarea
                      name="message"
                      value={formData.message}
                      onChange={handleChange}
                      rows={3}
                      className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-xl text-sm text-white placeholder-white/20 focus:outline-none focus:border-gold-500/40 transition-colors font-light resize-none"
                      placeholder="Allergies, celebrations, preferences..."
                    />
                  </div>

                  <motion.button
                    type="submit"
                    className="w-full py-3.5 bg-gold-500/90 hover:bg-gold-500 text-charcoal-900 text-sm tracking-wider font-medium rounded-xl transition-all"
                    whileHover={{ scale: 1.01 }}
                    whileTap={{ scale: 0.99 }}
                  >
                    Confirm Reservation
                  </motion.button>
                </form>
              )}
            </div>
          </SectionReveal>
        </div>
      </div>
    </section>
  )
}
