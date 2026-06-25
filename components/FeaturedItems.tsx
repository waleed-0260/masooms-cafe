"use client"

import { motion } from 'framer-motion'
import { UtensilsCrossed } from 'lucide-react'
import { featured, CartItem } from '@/lib/data'

interface FeaturedItemsProps {
  onAddToCart: (item: CartItem) => void
}

export default function FeaturedItems({ onAddToCart }: FeaturedItemsProps) {
  return (
    <section id="featured" className="bg-mc-warm py-24">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <p
            className="text-mc-mocha tracking-widest text-xs mb-3 uppercase"
            style={{ fontFamily: "'Lato', sans-serif" }}
          >
            Must Try
          </p>
          <h2
            className="text-mc-dark text-5xl font-bold"
            style={{ fontFamily: "'Playfair Display', serif" }}
          >
            Fan Favourites
          </h2>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {featured.map((item, idx) => (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
              viewport={{ once: true }}
              className="bg-white rounded-2xl shadow-md overflow-hidden"
            >
              <img
                src={`https://source.unsplash.com/featured/400x300/?${encodeURIComponent(item.imgQuery)}`}
                alt={item.name}
                className="w-full h-48 object-cover rounded-t-2xl"
                onError={(e) => {
                  e.currentTarget.style.display = 'none'
                  const fb = e.currentTarget.nextElementSibling as HTMLElement
                  if (fb) fb.style.display = 'flex'
                }}
              />
              <div
                className="w-full h-48 bg-mc-warm rounded-t-2xl items-center justify-center text-mc-muted"
                style={{ display: 'none' }}
              >
                <UtensilsCrossed size={32} />
              </div>

              <div className="p-4">
                <span className="bg-mc-amber text-white text-xs rounded-full px-2 py-0.5 inline-block mb-2">
                  {item.tag}
                </span>
                <h3
                  className="text-mc-dark text-xl font-semibold mb-1"
                  style={{ fontFamily: "'Playfair Display', serif" }}
                >
                  {item.name}
                </h3>
                <p
                  className="text-mc-muted text-sm mb-3 leading-relaxed"
                  style={{ fontFamily: "'Lato', sans-serif" }}
                >
                  {item.description}
                </p>
                <div className="flex items-center justify-between">
                  <span
                    className="text-mc-brown font-bold"
                    style={{ fontFamily: "'Lato', sans-serif" }}
                  >
                    {item.price}
                  </span>
                  <button
                    onClick={() =>
                      onAddToCart({ id: item.id, name: item.name, price: item.priceNum, quantity: 1 })
                    }
                    className="bg-mc-brown text-white text-sm rounded-full px-4 py-1.5 hover:bg-mc-mocha transition-colors"
                    style={{ fontFamily: "'Lato', sans-serif" }}
                  >
                    Add to Cart
                  </button>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
