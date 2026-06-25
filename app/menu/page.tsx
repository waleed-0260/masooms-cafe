"use client"

import { useState } from 'react'
import { AnimatePresence } from 'framer-motion'
import Navbar from '@/components/Navbar'
import Menu from '@/components/Menu'
import Footer from '@/components/Footer'
import CartSidebar from '@/components/CartSidebar'
import { CartItem } from '@/lib/data'

export default function MenuPage() {
  const [cart, setCart] = useState<CartItem[]>([])
  const [cartOpen, setCartOpen] = useState(false)

  const addToCart = (item: CartItem) => {
    setCart((prev) => {
      const existing = prev.find((i) => i.id === item.id)
      if (existing) {
        return prev.map((i) =>
          i.id === item.id ? { ...i, quantity: i.quantity + 1 } : i
        )
      }
      return [...prev, { ...item, quantity: 1 }]
    })
  }

  const updateCart = (id: number, qty: number) => {
    if (qty <= 0) {
      setCart((prev) => prev.filter((i) => i.id !== id))
    } else {
      setCart((prev) => prev.map((i) => (i.id === id ? { ...i, quantity: qty } : i)))
    }
  }

  const totalItems = cart.reduce((s, i) => s + i.quantity, 0)

  return (
    <>
      <Navbar cartCount={totalItems} onCartClick={() => setCartOpen(true)} />
      <div className="pt-24 bg-mc-cream min-h-screen">
        <div className="text-center py-20">
          <p
            className="text-mc-mocha text-xs tracking-widest mb-4 uppercase"
            style={{ fontFamily: "'Lato', sans-serif" }}
          >
            Explore
          </p>
          <h1
            className="text-mc-dark text-6xl font-bold"
            style={{ fontFamily: "'Playfair Display', serif", fontStyle: 'italic' }}
          >
            The Menu
          </h1>
        </div>
        <Menu onAddToCart={addToCart} />
      </div>
      <Footer />
      <AnimatePresence>
        {cartOpen && (
          <CartSidebar
            items={cart}
            onClose={() => setCartOpen(false)}
            onUpdate={updateCart}
            onClear={() => setCart([])}
          />
        )}
      </AnimatePresence>
    </>
  )
}
