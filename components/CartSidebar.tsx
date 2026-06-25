"use client"

import { useState } from 'react'
import { motion } from 'framer-motion'
import { X, Coffee, Minus, Plus } from 'lucide-react'
import { CartItem } from '@/lib/data'
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from '@/components/ui/alert-dialog'

interface CartSidebarProps {
  items: CartItem[]
  onClose: () => void
  onUpdate: (id: number, qty: number) => void
  onClear: () => void
}

export default function CartSidebar({ items, onClose, onUpdate, onClear }: CartSidebarProps) {
  const [dialogOpen, setDialogOpen] = useState(false)
  const total = items.reduce((s, i) => s + i.price * i.quantity, 0)

  return (
    <motion.div
      initial={{ x: '100%' }}
      animate={{ x: 0 }}
      exit={{ x: '100%' }}
      transition={{ type: 'tween', duration: 0.3 }}
      className="fixed right-0 top-0 z-50 w-80 h-full bg-white border-l border-mc-warm shadow-2xl flex flex-col"
    >
      {/* Header */}
      <div className="flex items-center justify-between p-5 border-b border-mc-warm">
        <h2
          className="text-mc-dark text-xl font-semibold"
          style={{ fontFamily: "'Playfair Display', serif", fontStyle: 'italic' }}
        >
          Your Order
        </h2>
        <button
          onClick={onClose}
          className="text-mc-muted hover:text-mc-dark transition-colors"
          aria-label="Close cart"
        >
          <X size={20} />
        </button>
      </div>

      {/* Items */}
      <div className="flex-1 overflow-y-auto p-5 space-y-4">
        {items.length === 0 ? (
          <div className="h-full flex flex-col items-center justify-center text-mc-muted gap-3 py-16">
            <Coffee size={40} />
            <p style={{ fontFamily: "'Lato', sans-serif" }}>Your cart is empty</p>
          </div>
        ) : (
          items.map((item) => (
            <div key={item.id} className="flex items-center gap-3">
              <div className="flex-1 min-w-0">
                <p
                  className="text-mc-dark text-sm font-medium truncate"
                  style={{ fontFamily: "'Lato', sans-serif" }}
                >
                  {item.name}
                </p>
                <p
                  className="text-mc-brown text-sm font-bold"
                  style={{ fontFamily: "'Lato', sans-serif" }}
                >
                  Rs {(item.price * item.quantity).toLocaleString()}
                </p>
              </div>
              <div className="flex items-center gap-1.5 bg-mc-warm rounded-full px-2 py-1 shrink-0">
                <button
                  onClick={() => onUpdate(item.id, item.quantity - 1)}
                  className="text-mc-muted hover:text-mc-dark transition-colors"
                  aria-label="Decrease quantity"
                >
                  <Minus size={13} />
                </button>
                <span
                  className="text-mc-dark text-sm w-5 text-center"
                  style={{ fontFamily: "'Lato', sans-serif" }}
                >
                  {item.quantity}
                </span>
                <button
                  onClick={() => onUpdate(item.id, item.quantity + 1)}
                  className="text-mc-muted hover:text-mc-dark transition-colors"
                  aria-label="Increase quantity"
                >
                  <Plus size={13} />
                </button>
              </div>
            </div>
          ))
        )}
      </div>

      {/* Footer */}
      {items.length > 0 && (
        <div className="p-5 border-t border-mc-warm space-y-3">
          <div className="flex items-center justify-between">
            <span
              className="text-mc-muted text-sm"
              style={{ fontFamily: "'Lato', sans-serif" }}
            >
              Total
            </span>
            <span
              className="text-mc-brown font-bold text-xl"
              style={{ fontFamily: "'Playfair Display', serif" }}
            >
              Rs {total.toLocaleString()}
            </span>
          </div>

          <AlertDialog open={dialogOpen} onOpenChange={setDialogOpen}>
            <AlertDialogTrigger asChild>
              <button
                className="w-full bg-mc-brown text-white font-bold py-3 rounded-full hover:bg-mc-mocha transition-colors"
                style={{ fontFamily: "'Lato', sans-serif" }}
              >
                PLACE ORDER
              </button>
            </AlertDialogTrigger>
            <AlertDialogContent>
              <AlertDialogHeader>
                <AlertDialogTitle
                  className="text-mc-dark text-xl"
                  style={{ fontFamily: "'Playfair Display', serif" }}
                >
                  Order Confirmed! ☕
                </AlertDialogTitle>
                <AlertDialogDescription
                  className="text-mc-muted"
                  style={{ fontFamily: "'Lato', sans-serif" }}
                >
                  Thank you! We've received your order. Our team will call you at 0300 0274844 to confirm delivery or table service.
                </AlertDialogDescription>
              </AlertDialogHeader>
              <AlertDialogFooter>
                <AlertDialogAction
                  onClick={() => {
                    onClear()
                    setDialogOpen(false)
                    onClose()
                  }}
                  className="bg-mc-brown text-white hover:bg-mc-mocha"
                >
                  Got it!
                </AlertDialogAction>
              </AlertDialogFooter>
            </AlertDialogContent>
          </AlertDialog>

          <button
            onClick={onClear}
            className="w-full text-center text-xs text-mc-muted underline underline-offset-2 hover:text-mc-brown transition-colors"
            style={{ fontFamily: "'Lato', sans-serif" }}
          >
            Clear Cart
          </button>
        </div>
      )}
    </motion.div>
  )
}
