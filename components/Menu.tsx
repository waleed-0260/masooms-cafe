"use client"

import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { UtensilsCrossed } from 'lucide-react'
import { menuCategories, CartItem } from '@/lib/data'

interface MenuProps {
  onAddToCart: (item: CartItem) => void
}

export default function Menu({ onAddToCart }: MenuProps) {
  const [activeCategory, setActiveCategory] = useState(menuCategories[0].category)

  const activeItems = menuCategories.find((c) => c.category === activeCategory)?.items ?? []

  return (
    <section id="menu" className="bg-mc-cream py-24">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-12">
          <h2
            className="text-mc-dark text-5xl font-bold"
            style={{ fontFamily: "'Playfair Display', serif", fontStyle: 'italic' }}
          >
            The Menu
          </h2>
        </div>

        {/* Scrollable Tab Row */}
        <div className="flex gap-2 overflow-x-auto pb-3 mb-10 no-scrollbar">
          {menuCategories.map(({ category, emoji }) => (
            <button
              key={category}
              onClick={() => setActiveCategory(category)}
              className={`shrink-0 text-sm rounded-full px-4 py-2 transition-colors ${
                activeCategory === category
                  ? 'bg-mc-brown text-white'
                  : 'border border-mc-mocha/30 text-mc-muted hover:text-mc-brown hover:border-mc-brown/40'
              }`}
              style={{ fontFamily: "'Lato', sans-serif" }}
            >
              {emoji} {category}
            </button>
          ))}
        </div>

        {/* Items Grid */}
        <AnimatePresence mode="wait">
          <motion.div
            key={activeCategory}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.25 }}
            className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4"
          >
            {activeItems.map((item, idx) => (
              <motion.div
                key={item.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.3, delay: idx * 0.04 }}
                className="bg-white rounded-2xl shadow-sm overflow-hidden"
              >
                <img
                  src={`https://source.unsplash.com/featured/400x280/?${encodeURIComponent(item.imgQuery)}`}
                  alt={item.name}
                  className="w-full h-44 object-cover rounded-t-2xl"
                  onError={(e) => {
                    e.currentTarget.style.display = 'none'
                    const fb = e.currentTarget.nextElementSibling as HTMLElement
                    if (fb) fb.style.display = 'flex'
                  }}
                />
                <div
                  className="w-full h-44 bg-mc-warm rounded-t-2xl items-center justify-center text-mc-muted"
                  style={{ display: 'none' }}
                >
                  <UtensilsCrossed size={28} />
                </div>

                <div className="p-4">
                  <h3
                    className="text-mc-dark font-semibold text-sm mb-1"
                    style={{ fontFamily: "'Playfair Display', serif" }}
                  >
                    {item.name}
                  </h3>
                  <p
                    className="text-mc-muted text-xs line-clamp-2 mb-3 leading-relaxed"
                    style={{ fontFamily: "'Lato', sans-serif" }}
                  >
                    {item.description}
                  </p>
                  <div className="flex items-center justify-between">
                    <span
                      className="text-mc-brown font-bold text-sm"
                      style={{ fontFamily: "'Lato', sans-serif" }}
                    >
                      {item.price}
                    </span>
                    <button
                      onClick={() =>
                        onAddToCart({ id: item.id, name: item.name, price: item.priceNum, quantity: 1 })
                      }
                      className="bg-mc-brown text-white text-xs rounded-full px-3 py-1 hover:bg-mc-mocha transition-colors"
                      style={{ fontFamily: "'Lato', sans-serif" }}
                    >
                      Add
                    </button>
                  </div>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  )
}
