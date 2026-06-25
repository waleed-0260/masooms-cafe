"use client"

import { motion } from 'framer-motion'
import { MapPin, Phone, Clock, Mail } from 'lucide-react'
import { restaurant } from '@/lib/data'

export default function About() {
  const infoBlocks = [
    { icon: MapPin, text: restaurant.address1 },
    { icon: MapPin, text: restaurant.address2 },
    { icon: Phone, text: `${restaurant.phone1} / ${restaurant.phone2}` },
    { icon: Clock, text: `Open daily ${restaurant.hours}` },
    { icon: Mail, text: restaurant.email },
  ]

  const stats = [
    { label: 'Google Reviews', value: '2,850+' },
    { label: 'Star Rating', value: '4.2 ★' },
    { label: 'Closing Time', value: '2 AM' },
    { label: 'Locations', value: '2 Branches' },
  ]

  return (
    <section id="about" className="bg-mc-cream py-24">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid md:grid-cols-2 gap-16 items-start">
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7 }}
            viewport={{ once: true }}
          >
            <p
              className="text-mc-mocha text-xs tracking-widest mb-4 uppercase"
              style={{ fontFamily: "'Lato', sans-serif" }}
            >
              Our Story
            </p>
            <h2
              className="text-mc-dark text-4xl font-bold mb-6"
              style={{ fontFamily: "'Playfair Display', serif" }}
            >
              Where Every Visit Feels Like Home
            </h2>
            <div className="space-y-4 mb-8" style={{ fontFamily: "'Lato', sans-serif" }}>
              <p className="text-mc-text leading-relaxed">
                Masoom's Café is Multan's most beloved dining destination, known for bringing warmth, great food, and unforgettable moments to every table. Since opening, we have grown into a household name across the city.
              </p>
              <p className="text-mc-text leading-relaxed">
                With two branches — one on Bosan Road in Gulgasht Colony and another in DHA Shopping Arcade — we serve the best steaks, wood-fired pizzas, artisan cakes, creamy pastas, and specialty coffee that Multan has to offer.
              </p>
              <p className="text-mc-text leading-relaxed">
                Boasting over 2,850 Google reviews and a loyal following, our cozy indoor and outdoor seating welcomes families, friend groups, couples, and solo coffee lovers alike — right up to 2 AM, every single day.
              </p>
            </div>

            <div className="space-y-3">
              {infoBlocks.map(({ icon: Icon, text }, i) => (
                <div key={i} className="flex items-start gap-3">
                  <Icon size={16} className="text-mc-mocha mt-0.5 shrink-0" />
                  <span
                    className="text-mc-muted text-sm"
                    style={{ fontFamily: "'Lato', sans-serif" }}
                  >
                    {text}
                  </span>
                </div>
              ))}
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7 }}
            viewport={{ once: true }}
          >
            <blockquote
              className="text-mc-mocha text-3xl italic font-semibold leading-snug mb-4"
              style={{ fontFamily: "'Playfair Display', serif" }}
            >
              "Best coffee, best cakes, and desserts in Multan."
            </blockquote>
            <p
              className="text-mc-muted text-sm mb-10"
              style={{ fontFamily: "'Lato', sans-serif" }}
            >
              — A Masoom's Regular
            </p>

            <div className="grid grid-cols-2 gap-4">
              {stats.map(({ label, value }) => (
                <div key={label} className="bg-white rounded-2xl p-5 shadow-sm">
                  <p
                    className="text-mc-brown text-2xl font-bold mb-1"
                    style={{ fontFamily: "'Playfair Display', serif" }}
                  >
                    {value}
                  </p>
                  <p
                    className="text-mc-muted text-xs"
                    style={{ fontFamily: "'Lato', sans-serif" }}
                  >
                    {label}
                  </p>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
