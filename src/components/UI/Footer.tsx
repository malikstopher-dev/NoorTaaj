'use client'

import { motion } from 'framer-motion'

export default function Footer() {
  const currentYear = new Date().getFullYear()

  return (
    <footer className="relative bg-charcoal-900 border-t border-white/5 overflow-hidden">
      <div
        className="absolute inset-0 opacity-20"
        style={{
          background: `
            radial-gradient(ellipse at 50% 0%, rgba(212, 160, 23, 0.1) 0%, transparent 60%),
            radial-gradient(ellipse at 80% 100%, rgba(212, 160, 23, 0.05) 0%, transparent 50%)
          `,
        }}
      />

      <div className="relative max-w-7xl mx-auto px-6 py-20">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h3 className="text-2xl font-serif font-bold mb-4">
              <span className="text-gold-500">NTV</span>
            </h3>
            <p className="text-white/40 text-sm leading-relaxed font-light">
              NoorTaaj Village Sweets & Snacks Restaurant. Experience the finest culinary journey in the heart of Kinshasa.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
          >
            <h4 className="text-sm tracking-wider uppercase text-gold-400 mb-4 font-medium">Hours</h4>
            <div className="space-y-2 text-sm text-white/40 font-light">
              <p>Monday - Sunday</p>
              <p className="text-white/60">8:00 AM - 10:00 PM</p>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <h4 className="text-sm tracking-wider uppercase text-gold-400 mb-4 font-medium">Contact</h4>
            <div className="space-y-2 text-sm text-white/40 font-light">
              <p>CMK Hospital, Av. Bas Congo</p>
              <p>Kinshasa, DRC</p>
              <a href="tel:+243827000299" className="block text-gold-400 hover:text-gold-300 transition-colors">
                +243 827 000 299
              </a>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.3 }}
          >
            <h4 className="text-sm tracking-wider uppercase text-gold-400 mb-4 font-medium">Follow Us</h4>
            <div className="flex gap-4">
              {['Instagram', 'Facebook', 'TikTok'].map((platform) => (
                <motion.a
                  key={platform}
                  href="#"
                  className="w-10 h-10 rounded-full glass flex items-center justify-center text-white/40 hover:text-gold-400 hover:border-gold-500/30 transition-colors text-xs tracking-wider"
                  whileHover={{ scale: 1.1, y: -2 }}
                  whileTap={{ scale: 0.95 }}
                >
                  {platform[0]}
                </motion.a>
              ))}
            </div>
          </motion.div>
        </div>

        <div className="border-t border-white/5 pt-8 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-xs text-white/30 font-light">
            &copy; {currentYear} NOORTAAJ VILLAGE. All rights reserved.
          </p>
          <div className="flex gap-6 text-xs text-white/30 font-light">
            <a href="#" className="hover:text-gold-400 transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-gold-400 transition-colors">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  )
}
