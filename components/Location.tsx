"use client"

import { motion } from 'framer-motion'
import { MapPin, Phone, Clock } from 'lucide-react'
import { restaurant } from '@/lib/data'

const branches = [
  {
    name: 'Branch 1 — Bosan Road',
    address: restaurant.address1,
    phone: restaurant.phone1,
    hours: restaurant.hours,
  },
  {
    name: 'Branch 2 — DHA',
    address: restaurant.address2,
    phone: restaurant.phone2,
    hours: restaurant.hours,
  },
]

export default function Location() {
  return (
    <section id="location" className="bg-mc-cream py-24">
      <div className="max-w-7xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
        >
          <h2
            className="text-mc-dark text-5xl font-bold text-center mb-16"
            style={{ fontFamily: "'Playfair Display', serif", fontStyle: 'italic' }}
          >
            Find Us
          </h2>

          <div className="grid md:grid-cols-2 gap-6 mb-10">
            {branches.map(({ name, address, phone, hours }) => (
              <div key={name} className="bg-white rounded-2xl p-6 shadow-sm">
                <h3
                  className="text-mc-dark text-xl font-semibold mb-5"
                  style={{ fontFamily: "'Playfair Display', serif" }}
                >
                  {name}
                </h3>
                <div className="space-y-3">
                  <div className="flex items-start gap-3">
                    <MapPin size={15} className="text-mc-mocha mt-0.5 shrink-0" />
                    <span
                      className="text-mc-muted text-sm"
                      style={{ fontFamily: "'Lato', sans-serif" }}
                    >
                      {address}
                    </span>
                  </div>
                  <div className="flex items-center gap-3">
                    <Phone size={15} className="text-mc-mocha shrink-0" />
                    <a
                      href={`tel:${phone.replace(/\s/g, '')}`}
                      className="text-mc-muted text-sm hover:text-mc-brown transition-colors"
                      style={{ fontFamily: "'Lato', sans-serif" }}
                    >
                      {phone}
                    </a>
                  </div>
                  <div className="flex items-center gap-3">
                    <Clock size={15} className="text-mc-mocha shrink-0" />
                    <span
                      className="text-mc-muted text-sm"
                      style={{ fontFamily: "'Lato', sans-serif" }}
                    >
                      {hours}
                    </span>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Map */}
          <iframe
            src="https://maps.google.com/maps?q=Bosan+Road+Gulgasht+Colony+Multan&output=embed"
            className="w-full h-72 rounded-2xl border border-mc-warm"
            loading="lazy"
            title="Masoom's Café Location — Bosan Road Multan"
          />

          {/* Social Links */}
          <div className="flex justify-center gap-8 mt-10">
            <a
              href={restaurant.instagram}
              target="_blank"
              rel="noopener noreferrer"
              className="text-mc-mocha hover:text-mc-brown transition-colors text-sm font-medium"
              style={{ fontFamily: "'Lato', sans-serif" }}
            >
              📷 Instagram
            </a>
            <a
              href={restaurant.facebook}
              target="_blank"
              rel="noopener noreferrer"
              className="text-mc-mocha hover:text-mc-brown transition-colors text-sm font-medium"
              style={{ fontFamily: "'Lato', sans-serif" }}
            >
              📘 Facebook
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
