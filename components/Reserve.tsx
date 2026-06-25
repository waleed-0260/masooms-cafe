"use client"

import { useState } from 'react'
import { motion } from 'framer-motion'

const timeSlots = [
  '10:00 AM', '11:00 AM', '12:00 PM', '1:00 PM', '2:00 PM', '3:00 PM',
  '4:00 PM', '5:00 PM', '6:00 PM', '7:00 PM', '8:00 PM', '9:00 PM',
  '10:00 PM', '11:00 PM', '12:00 AM', '1:00 AM',
]

const occasions = ['Casual', 'Birthday', 'Anniversary', 'Business', 'Date Night']

export default function Reserve() {
  const [selectedBranch, setSelectedBranch] = useState<'bosan' | 'dha'>('bosan')
  const [submitted, setSubmitted] = useState(false)
  const [form, setForm] = useState({
    name: '',
    phone: '',
    date: '',
    time: '6:00 PM',
    guests: '2',
    occasion: 'Casual',
    requests: '',
  })

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    setSubmitted(true)
  }

  const inputClass =
    'w-full border border-mc-mocha/20 rounded-xl px-4 py-3 text-mc-dark bg-white focus:outline-none focus:border-mc-brown text-sm transition-colors'

  return (
    <section id="reserve" className="bg-mc-warm py-24">
      <div className="max-w-2xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
        >
          <h2
            className="text-mc-dark text-5xl font-bold text-center mb-4"
            style={{ fontFamily: "'Playfair Display', serif", fontStyle: 'italic' }}
          >
            Reserve Your Table
          </h2>
          <p
            className="text-mc-muted text-sm text-center mb-10"
            style={{ fontFamily: "'Lato', sans-serif" }}
          >
            Call us at 0300 0274844 (Bosan Road) or 0333 0274744 (DHA) or fill the form below
          </p>

          {/* Branch Selector */}
          <div className="grid grid-cols-2 gap-4 mb-8">
            {([
              { key: 'bosan', label: 'Branch 1 — Bosan Road' },
              { key: 'dha', label: 'Branch 2 — DHA' },
            ] as const).map(({ key, label }) => (
              <button
                key={key}
                onClick={() => setSelectedBranch(key)}
                className={`rounded-2xl p-4 text-sm font-medium transition-colors ${
                  selectedBranch === key
                    ? 'bg-mc-brown text-white'
                    : 'bg-white border border-mc-mocha/20 text-mc-muted hover:text-mc-brown'
                }`}
                style={{ fontFamily: "'Lato', sans-serif" }}
              >
                {label}
              </button>
            ))}
          </div>

          {submitted ? (
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              className="bg-green-50 border border-green-200 rounded-2xl p-8 text-center"
            >
              <p
                className="text-green-700 text-xl"
                style={{ fontFamily: "'Playfair Display', serif" }}
              >
                ✅ Reservation request sent! We'll call you to confirm. See you at Masoom's! ☕
              </p>
            </motion.div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-5">
              <div>
                <label
                  className="text-mc-muted text-xs mb-1.5 block"
                  style={{ fontFamily: "'Lato', sans-serif" }}
                >
                  Name
                </label>
                <input
                  type="text"
                  required
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                  className={inputClass}
                  style={{ fontFamily: "'Lato', sans-serif" }}
                  placeholder="Your name"
                />
              </div>

              <div>
                <label
                  className="text-mc-muted text-xs mb-1.5 block"
                  style={{ fontFamily: "'Lato', sans-serif" }}
                >
                  Phone
                </label>
                <input
                  type="tel"
                  required
                  value={form.phone}
                  onChange={(e) => setForm({ ...form, phone: e.target.value })}
                  className={inputClass}
                  style={{ fontFamily: "'Lato', sans-serif" }}
                  placeholder="03XX XXXXXXX"
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label
                    className="text-mc-muted text-xs mb-1.5 block"
                    style={{ fontFamily: "'Lato', sans-serif" }}
                  >
                    Date
                  </label>
                  <input
                    type="date"
                    required
                    value={form.date}
                    onChange={(e) => setForm({ ...form, date: e.target.value })}
                    className={inputClass}
                    style={{ fontFamily: "'Lato', sans-serif" }}
                  />
                </div>
                <div>
                  <label
                    className="text-mc-muted text-xs mb-1.5 block"
                    style={{ fontFamily: "'Lato', sans-serif" }}
                  >
                    Time
                  </label>
                  <select
                    value={form.time}
                    onChange={(e) => setForm({ ...form, time: e.target.value })}
                    className={inputClass}
                    style={{ fontFamily: "'Lato', sans-serif" }}
                  >
                    {timeSlots.map((t) => (
                      <option key={t} value={t}>
                        {t}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div>
                <label
                  className="text-mc-muted text-xs mb-1.5 block"
                  style={{ fontFamily: "'Lato', sans-serif" }}
                >
                  Guests
                </label>
                <select
                  value={form.guests}
                  onChange={(e) => setForm({ ...form, guests: e.target.value })}
                  className={inputClass}
                  style={{ fontFamily: "'Lato', sans-serif" }}
                >
                  {Array.from({ length: 14 }, (_, i) => i + 1).map((n) => (
                    <option key={n} value={n}>
                      {n} {n === 1 ? 'Guest' : 'Guests'}
                    </option>
                  ))}
                  <option value="15+">15+ Guests</option>
                </select>
              </div>

              <div>
                <label
                  className="text-mc-muted text-xs mb-1.5 block"
                  style={{ fontFamily: "'Lato', sans-serif" }}
                >
                  Occasion
                </label>
                <select
                  value={form.occasion}
                  onChange={(e) => setForm({ ...form, occasion: e.target.value })}
                  className={inputClass}
                  style={{ fontFamily: "'Lato', sans-serif" }}
                >
                  {occasions.map((o) => (
                    <option key={o} value={o}>
                      {o}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label
                  className="text-mc-muted text-xs mb-1.5 block"
                  style={{ fontFamily: "'Lato', sans-serif" }}
                >
                  Special Requests
                </label>
                <textarea
                  value={form.requests}
                  onChange={(e) => setForm({ ...form, requests: e.target.value })}
                  rows={3}
                  className={`${inputClass} resize-none`}
                  style={{ fontFamily: "'Lato', sans-serif" }}
                  placeholder="Any dietary requirements or special arrangements?"
                />
              </div>

              <button
                type="submit"
                className="w-full bg-mc-brown text-white font-bold rounded-full px-10 py-3 hover:bg-mc-mocha transition-colors"
                style={{ fontFamily: "'Lato', sans-serif" }}
              >
                Reserve My Table
              </button>
            </form>
          )}
        </motion.div>
      </div>
    </section>
  )
}
