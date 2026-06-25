"use client"

import Navbar from '@/components/Navbar'
import About from '@/components/About'
import Footer from '@/components/Footer'

export default function AboutPage() {
  return (
    <>
      <Navbar cartCount={0} onCartClick={() => {}} />
      <div className="pt-24 bg-mc-warm min-h-screen">
        <div className="text-center py-20 bg-mc-cream">
          <p
            className="text-mc-mocha text-xs tracking-widest mb-4 uppercase"
            style={{ fontFamily: "'Lato', sans-serif" }}
          >
            Our Story
          </p>
          <h1
            className="text-mc-dark text-6xl font-bold"
            style={{ fontFamily: "'Playfair Display', serif", fontStyle: 'italic' }}
          >
            About Us
          </h1>
        </div>
        <About />
      </div>
      <Footer />
    </>
  )
}
