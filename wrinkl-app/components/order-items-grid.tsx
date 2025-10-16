"use client"

import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Plus, Minus } from "lucide-react"

export interface OrderItem {
  id: string
  name: string
  price: number
  quantity: number
}

interface OrderItemsGridProps {
  items: OrderItem[]
  onQuantityChange: (id: string, quantity: number) => void
}

export function OrderItemsGrid({ items, onQuantityChange }: OrderItemsGridProps) {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
      {items.map((item) => (
        <Card key={item.id} className="p-4 hover:shadow-lg transition-shadow">
          <h3 className="font-semibold text-lg mb-2">{item.name}</h3>
          <p className="text-primary font-bold text-xl mb-4">₹{item.price}</p>
          <div className="flex items-center justify-between gap-2">
            <Button
              variant="outline"
              size="sm"
              onClick={() => onQuantityChange(item.id, Math.max(0, item.quantity - 1))}
              className="rounded-full w-10 h-10 p-0"
            >
              <Minus className="w-4 h-4" />
            </Button>
            <span className="font-semibold text-lg w-8 text-center">{item.quantity}</span>
            <Button
              variant="outline"
              size="sm"
              onClick={() => onQuantityChange(item.id, item.quantity + 1)}
              className="rounded-full w-10 h-10 p-0"
            >
              <Plus className="w-4 h-4" />
            </Button>
          </div>
        </Card>
      ))}
    </div>
  )
}
