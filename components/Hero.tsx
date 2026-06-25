"use client"

import Link from 'next/link'
import { motion } from 'framer-motion'

const HERO_IMAGE = "https://images.unsplash.com/photo-1501339847302-ac426a4a7cbb?w=1920&q=80"

export default function Hero() {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      <img
        src={HERO_IMAGE}
        alt="Masoom's Café interior"
        className="absolute inset-0 w-full h-full object-cover"
      />
      <div className="absolute inset-0 bg-gradient-to-b from-mc-dark/75 via-mc-dark/40 to-mc-dark/85" />

      <div className="relative z-10 text-center max-w-5xl mx-auto px-6 flex flex-col items-center">
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="text-mc-amber text-xs tracking-[0.3em] mb-6"
          style={{ fontFamily: "'Lato', sans-serif" }}
        >
          GULGASHT · MULTAN
        </motion.p>

        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="text-mc-cream text-6xl md:text-9xl font-black mb-6 leading-tight"
          style={{ fontFamily: "'Playfair Display', serif", fontStyle: 'italic' }}
        >
          Sweet and Savory
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.6 }}
          className="text-mc-warm text-sm mb-10"
          style={{ fontFamily: "'Lato', sans-serif" }}
        >
          Indoor & outdoor dining · 10 AM – 2 AM · Two locations
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.8 }}
          className="flex flex-col sm:flex-row gap-4 justify-center"
        >
          <Link
            href="/menu"
            className="bg-mc-amber text-mc-dark font-bold rounded-full px-8 py-3 hover:bg-mc-amber/90 transition-colors"
            style={{ fontFamily: "'Lato', sans-serif" }}
          >
            Explore Menu
          </Link>
          <Link
            href="/reserve"
            className="border-2 border-mc-cream text-mc-cream rounded-full px-8 py-3 hover:bg-mc-cream/10 transition-colors"
            style={{ fontFamily: "'Lato', sans-serif" }}
          >
            Reserve Table
          </Link>
        </motion.div>
      </div>
    </section>
  )
}
