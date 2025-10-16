"use client"

import { Button } from "@/components/ui/button"

interface HeroSectionProps {
  onOrderClick: () => void
}

export function HeroSection({ onOrderClick }: HeroSectionProps) {
  return (
    <section className="min-h-screen bg-gradient-to-br from-primary to-secondary flex items-center justify-center px-4 py-20">
      <div className="max-w-2xl text-center">
        <h1 className="text-5xl md:text-6xl font-bold text-primary-foreground mb-6 text-balance">Wrinkl</h1>
        <p className="text-2xl md:text-3xl font-semibold text-primary-foreground mb-4 text-balance">
          Instant Ironing, Delivered Fast
        </p>
        <p className="text-lg md:text-xl text-primary-foreground/90 mb-8 text-balance">
          Place your order online and get it picked up today!
        </p>
        <Button
          onClick={onOrderClick}
          size="lg"
          className="bg-white text-primary hover:bg-gray-100 font-bold text-lg px-8 py-6 rounded-lg shadow-lg hover:shadow-xl transition-all"
        >
          Place Your Order
        </Button>
      </div>
    </section>
  )
}
