"use client"

import { useRef, useState } from "react"
import { HeroSection } from "@/components/hero-section"
import { OrderItemsGrid, type OrderItem } from "@/components/order-items-grid"
import { OrderForm } from "@/components/order-form"
import { Footer } from "@/components/footer"

const ITEMS: OrderItem[] = [
  { id: "tshirt", name: "T-Shirt / Shirt", price: 12, quantity: 0 },
  { id: "pant", name: "Pant", price: 12, quantity: 0 },
  { id: "cotton", name: "Cotton Saree", price: 50, quantity: 0 },
  { id: "synthetic", name: "Synthetic Saree", price: 40, quantity: 0 },
  { id: "blouse", name: "Blouse", price: 12, quantity: 0 },
  { id: "silk", name: "Silk Saree", price: 60, quantity: 0 },
  { id: "burqa", name: "Burqa", price: 20, quantity: 0 },
  { id: "lungi", name: "Lungi", price: 20, quantity: 0 },
]

export default function Home() {
  const orderSectionRef = useRef<HTMLDivElement>(null)
  const [items, setItems] = useState<OrderItem[]>(ITEMS)

  const handleOrderClick = () => {
    orderSectionRef.current?.scrollIntoView({ behavior: "smooth" })
  }

  const handleQuantityChange = (id: string, quantity: number) => {
    setItems((prev) => prev.map((item) => (item.id === id ? { ...item, quantity } : item)))
  }

  const totalPrice = items.reduce((sum, item) => sum + item.price * item.quantity, 0)

  const handleSubmitOrder = async (formData: any) => {
    const orderItems = items
      .filter((item) => item.quantity > 0)
      .map((item) => ({
        id: item.id,
        name: item.name,
        quantity: item.quantity,
        price: item.price,
      }))

    const response = await fetch("/api/orders", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        ...formData,
        items: orderItems,
        totalPrice,
      }),
    })

    if (!response.ok) throw new Error("Failed to submit order")
  }

  return (
    <main>
      <HeroSection onOrderClick={handleOrderClick} />

      <section ref={orderSectionRef} className="py-16 px-4 bg-background">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-bold text-center mb-12 text-primary">Select Your Items</h2>
          <OrderItemsGrid items={items} onQuantityChange={handleQuantityChange} />

          <div className="mt-16">
            <OrderForm totalPrice={totalPrice} items={items} onSubmit={handleSubmitOrder} />
          </div>
        </div>
      </section>

      <Footer />
    </main>
  )
}
