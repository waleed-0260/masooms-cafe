"use client"

import Link from 'next/link'
import { MapPin, Phone, Mail } from 'lucide-react'
import { restaurant } from '@/lib/data'

export default function Footer() {
  return (
    <footer className="bg-mc-dark py-12 px-6 text-mc-cream">
      <div className="max-w-7xl mx-auto">
        <div className="grid md:grid-cols-3 gap-10 mb-10">
          <div>
            <div className="flex items-baseline gap-1 mb-3">
              <span
                className="text-mc-amber text-2xl font-bold"
                style={{ fontFamily: "'Playfair Display', serif", fontStyle: 'italic' }}
              >
                Masoom's
              </span>
              <span
                className="text-mc-cream text-sm tracking-widest"
                style={{ fontFamily: "'Lato', sans-serif" }}
              >
                Café
              </span>
            </div>
            <p
              className="text-mc-muted text-sm mb-4"
              style={{ fontFamily: "'Lato', sans-serif" }}
            >
              {restaurant.tagline}
            </p>
            <div className="flex gap-4">
              <a
                href={restaurant.instagram}
                target="_blank"
                rel="noopener noreferrer"
                className="text-mc-muted hover:text-mc-amber transition-colors text-xs flex items-center gap-1"
                style={{ fontFamily: "'Lato', sans-serif" }}
              >
                Instagram
              </a>
              <a
                href={restaurant.facebook}
                target="_blank"
                rel="noopener noreferrer"
                className="text-mc-muted hover:text-mc-amber transition-colors text-xs flex items-center gap-1"
                style={{ fontFamily: "'Lato', sans-serif" }}
              >
                Facebook
              </a>
            </div>
          </div>

          <div className="space-y-4">
            <h4
              className="text-mc-amber text-xs tracking-widest uppercase"
              style={{ fontFamily: "'Lato', sans-serif" }}
            >
              Locations
            </h4>
            <div className="flex items-start gap-2">
              <MapPin size={13} className="text-mc-mocha mt-0.5 shrink-0" />
              <p className="text-mc-muted text-xs" style={{ fontFamily: "'Lato', sans-serif" }}>
                {restaurant.address1}
              </p>
            </div>
            <div className="flex items-start gap-2">
              <MapPin size={13} className="text-mc-mocha mt-0.5 shrink-0" />
              <p className="text-mc-muted text-xs" style={{ fontFamily: "'Lato', sans-serif" }}>
                {restaurant.address2}
              </p>
            </div>
          </div>

          <div className="space-y-4">
            <h4
              className="text-mc-amber text-xs tracking-widest uppercase"
              style={{ fontFamily: "'Lato', sans-serif" }}
            >
              Contact
            </h4>
            <a
              href={`tel:${restaurant.phone1.replace(/\s/g, '')}`}
              className="flex items-center gap-2 text-mc-muted hover:text-mc-cream text-xs transition-colors"
              style={{ fontFamily: "'Lato', sans-serif" }}
            >
              <Phone size={13} />
              {restaurant.phone1}
            </a>
            <a
              href={`tel:${restaurant.phone2.replace(/\s/g, '')}`}
              className="flex items-center gap-2 text-mc-muted hover:text-mc-cream text-xs transition-colors"
              style={{ fontFamily: "'Lato', sans-serif" }}
            >
              <Phone size={13} />
              {restaurant.phone2}
            </a>
            <a
              href={`mailto:${restaurant.email}`}
              className="flex items-center gap-2 text-mc-muted hover:text-mc-cream text-xs transition-colors"
              style={{ fontFamily: "'Lato', sans-serif" }}
            >
              <Mail size={13} />
              {restaurant.email}
            </a>
          </div>
        </div>

        <div className="border-t border-mc-surface pt-6">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            <p
              className="text-mc-muted text-xs"
              style={{ fontFamily: "'Lato', sans-serif" }}
            >
              © 2025 Masoom's Café Multan. All rights reserved.
            </p>
            <div className="flex gap-6">
              {[
                { href: '/', label: 'Home' },
                { href: '/about', label: 'About' },
                { href: '/menu', label: 'Menu' },
                { href: '/reserve', label: 'Reserve' },
              ].map(({ href, label }) => (
                <Link
                  key={href}
                  href={href}
                  className="text-mc-muted hover:text-mc-cream text-xs transition-colors"
                  style={{ fontFamily: "'Lato', sans-serif" }}
                >
                  {label}
                </Link>
              ))}
            </div>
          </div>
        </div>
      </div>
    </footer>
  )
}
